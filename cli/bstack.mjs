#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  linkSync, lstatSync, mkdirSync, readFileSync, readdirSync, realpathSync,
  renameSync, rmdirSync, rmSync, unlinkSync, writeFileSync,
} from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, posix, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { InstallCancelled, askPath, pick, showChoice, showIntro, showSummary } from './install-ui.mjs';

const packageFile = new URL('../package.json', import.meta.url);
const { version } = JSON.parse(readFileSync(packageFile));
const variants = { core: 18, full: 24 };
const variantDetails = {
  core: 'Reframe, research/distill, planning, Brownfield grill/wayfinder, Sofia tickets, explore, build/TEST, v7.3 review, babysit, ship and correct.',
  full: 'Adds Party, Interrogate, Arena, Swarm, Formal verification and v7.3 human-calibrated Eval.',
};
const sharedSkillsPath = '.agents/skills';
const platforms = {
  codex: { label: 'Codex', skills: sharedSkillsPath, entry: '$bstack' },
  'claude-code': { label: 'Claude Code', skills: '.claude/skills', agents: '.claude/agents', entry: '/bstack' },
  cursor: { label: 'Grok Build (Cursor)', skills: '.cursor/skills', agents: '.cursor/agents', sharedSkills: true, entry: '/bstack' },
  antigravity: {
    label: 'Google Antigravity (agy)', skills: sharedSkillsPath, agents: '.agents/agents',
    globalSkills: '.gemini/config/skills', globalAgents: '.gemini/agents',
    entry: '/bstack',
    agentFlags: '\nsubagent: true\nmainAgent: false',
  },
  gemini: {
    label: 'Gemini CLI', skills: '.gemini/skills', agents: '.gemini/agents', sharedSkills: true,
    entry: 'Ask to use the bstack Skill',
  },
};
const platformAliases = new Map([
  ['grok-build', 'cursor'], ['agy', 'antigravity'], ['antigravity-cli', 'antigravity'], ['gemini-cli', 'gemini'],
]);
const statePath = '.bstack/install.json';
const configPath = '.bstack/config.json';
const defaultOutputFolder = '_bstack-output';
const payloadPath = '.bstack/plugin';
const lockPath = '.bstack-install';
const platformIds = Object.keys(platforms);
const terminal = process.stdin.isTTY && process.stdout.isTTY;
const managedPath = /^(?:\.bstack\/plugin\/(?:[\w.-]+\/)*[\w.-]+|\.(?:agents|claude|cursor|gemini|gemini\/config)\/skills\/bstack(?:-[a-z0-9-]+)?\/SKILL\.md)$/;
const nativeAgentPath = /^\.(?:codex\/agents\/bstack-[a-z-]+\.toml|(?:agents|claude|cursor|gemini)\/agents\/bstack-[a-z-]+\.md)$/;
const help = `Bstack ${version}

  bstack [install] [--directory PATH | --global] [--variant core|full] [--tools ID,ID]
                   [--output-folder PATH] [--yes] [--force]
  bstack install --list-tools
  bstack status [--directory PATH | --global]
  bstack uninstall [--directory PATH | --global] [--force]
  bstack config [--directory PATH | --global] [--output-folder PATH]

Run bstack in a terminal to choose a package and platforms. For a fresh
non-interactive install, use --yes --tools. Core is the default. On reinstall,
omitted choices reuse the saved settings. --tools selects the complete list.
Use --global (-g) to install, verify, or uninstall global user skills and agents under HOME.
Use --force on install to replace existing unmanaged Bstack files, or on uninstall to remove modified managed files.
The default output folder is ${defaultOutputFolder}. Relative paths start at the project root.
`;

function stat(path) {
  return lstatSync(path, { throwIfNoEntry: false });
}

function digest(data) {
  return createHash('sha256').update(data).digest('hex');
}

function json(data) {
  return Buffer.from(JSON.stringify(data, null, 2) + '\n');
}

function variantId(value) {
  if (!Object.hasOwn(variants, value)) throw new Error('Choose core or full for --variant.');
  return value;
}

function toolIds(value) {
  const ids = new Set(value.split(',').map(id => id.trim()).map(id => platformAliases.get(id) ?? id));
  for (const id of ids) {
    if (!Object.hasOwn(platforms, id)) throw new Error(`Unknown platform: ${id || '(empty)'}. Use --list-tools.`);
  }
  return platformIds.filter(id => ids.has(id));
}

function usesSharedSkills(tools, global = false) {
  return tools.some(id => (global ? (platforms[id].globalSkills ?? platforms[id].skills) : platforms[id].skills) === sharedSkillsPath);
}

function skillPaths(tools, global = false) {
  const useShared = usesSharedSkills(tools, global);
  return new Set(tools.map(id => {
    const platform = platforms[id];
    const dir = global ? (platform.globalSkills ?? platform.skills) : platform.skills;
    return platform.sharedSkills && useShared ? sharedSkillsPath : dir;
  }));
}

function readProjectFile(root, path) {
  const parts = path.split('/');
  for (let i = 1; i < parts.length; i++) {
    const parent = parts.slice(0, i).join('/');
    const info = stat(join(root, parent));
    if (!info) return undefined;
    if (!info.isDirectory()) throw new Error(`${parent} must be a real directory.`);
  }
  const file = join(root, path);
  const info = stat(file);
  if (!info) return undefined;
  if (!info.isFile()) throw new Error(`${path} must be a regular file.`);
  return readFileSync(file);
}

function readState(root) {
  const raw = readProjectFile(root, statePath);
  if (!raw) return { raw, files: {} };
  const saved = JSON.parse(raw);
  if (saved.schema !== 1 || typeof saved.version !== 'string' || !Array.isArray(saved.tools) ||
      !saved.files || typeof saved.files !== 'object' || Array.isArray(saved.files)) {
    throw new Error(`Invalid state in ${statePath}.`);
  }
  const variant = variantId(saved.variant);
  const tools = toolIds(saved.tools.join(','));
  for (const [path, hash] of Object.entries(saved.files)) {
    if ((!managedPath.test(path) && !nativeAgentPath.test(path)) ||
        path.split('/').some(part => part === '.' || part === '..') ||
        typeof hash !== 'string' || !/^[a-f0-9]{64}$/.test(hash)) {
      throw new Error(`Invalid file entry in ${statePath}: ${path}`);
    }
  }
  return { ...saved, raw, variant, tools };
}

function outputFolderValue(value) {
  if (typeof value !== 'string' || !value.trim() || /[\x00-\x1f\x7f]/.test(value)) {
    throw new Error('Use a non-empty directory path for output_folder.');
  }
  return value.trim();
}

function resolveWorktreeMainRoot(root) {
  const gitMarker = stat(join(root, '.git'));
  if (!gitMarker || !gitMarker.isFile()) return undefined;
  const content = readFileSync(join(root, '.git'), 'utf8').trim();
  const match = content.match(/^gitdir:\s*(.+)$/m);
  if (!match) return undefined;
  const gitDir = resolve(root, match[1].trim());
  const commonFile = stat(join(gitDir, 'commondir'));
  if (!commonFile || !commonFile.isFile()) return undefined;
  const commonRel = readFileSync(join(gitDir, 'commondir'), 'utf8').trim();
  const commonGitDir = resolve(gitDir, commonRel);
  const mainRoot = dirname(commonGitDir);
  if (mainRoot === root) return undefined;
  const mainInfo = stat(mainRoot);
  return mainInfo?.isDirectory() ? realpathSync(mainRoot) : undefined;
}

function resolveGitWorkspacePointer(root) {
  try {
    const raw = execFileSync('git', ['config', '--get', 'bstack.workspace'], {
      cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (!raw) return undefined;
    const candidate = resolve(root, raw);
    const info = stat(candidate);
    if (!info?.isDirectory()) return undefined;
    const resolved = realpathSync(candidate);
    return resolved === root ? undefined : resolved;
  } catch {
    return undefined;
  }
}

function resolveAncestorConfigRoot(root, skipRoots = new Set()) {
  const home = realpathSync(homedir());
  let dir = dirname(root);
  while (dir && dir !== dirname(dir)) {
    const normalized = stat(dir)?.isDirectory() ? realpathSync(dir) : undefined;
    if (!normalized || normalized === home) break;
    if (!skipRoots.has(normalized) && readProjectFile(normalized, configPath)) {
      return normalized;
    }
    dir = dirname(normalized);
  }
  return undefined;
}

function listCustomOverrides(root) {
  const customDir = join(root, '.bstack/custom');
  const info = stat(customDir);
  if (!info?.isDirectory()) return [];
  const entries = readdirSync(customDir, { recursive: true, withFileTypes: true });
  return entries
    .filter(e => e.isFile() && !e.name.startsWith('.'))
    .map(e => relative(customDir, join(e.parentPath, e.name)).split(sep).join('/'))
    .sort();
}

function readConfig(root, options = {}) {
  const { allowWorktreeInherit = true } = options;
  const raw = readProjectFile(root, configPath);
  if (raw) {
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error(`Invalid object in ${configPath}.`);
    const outputFolder = Object.hasOwn(data, 'output_folder') ? outputFolderValue(data.output_folder) : defaultOutputFolder;
    return { raw, data, outputFolder, inheritedFrom: undefined, inheritKind: undefined };
  }
  if (allowWorktreeInherit) {
    const checked = new Set([root]);
    const mainRoot = resolveWorktreeMainRoot(root);
    if (mainRoot) {
      checked.add(mainRoot);
      const inherited = readConfig(mainRoot, { allowWorktreeInherit: false });
      if (inherited.raw) {
        return { raw: undefined, data: {}, outputFolder: inherited.outputFolder, inheritedFrom: mainRoot, inheritKind: 'worktree' };
      }
    }
    const workspaceRoot = resolveGitWorkspacePointer(root);
    if (workspaceRoot && !checked.has(workspaceRoot)) {
      checked.add(workspaceRoot);
      const inherited = readConfig(workspaceRoot, { allowWorktreeInherit: false });
      if (inherited.raw) {
        return { raw: undefined, data: {}, outputFolder: inherited.outputFolder, inheritedFrom: workspaceRoot, inheritKind: 'workspace' };
      }
    }
    const ancestorRoot = resolveAncestorConfigRoot(root, checked);
    if (ancestorRoot) {
      const inherited = readConfig(ancestorRoot, { allowWorktreeInherit: false });
      if (inherited.raw) {
        return { raw: undefined, data: {}, outputFolder: inherited.outputFolder, inheritedFrom: ancestorRoot, inheritKind: 'ancestor' };
      }
    }
  }
  return { raw: undefined, data: {}, outputFolder: defaultOutputFolder, inheritedFrom: undefined, inheritKind: undefined };
}

function configChanges(config, outputFolder) {
  if (config.raw && config.data.output_folder === outputFolder) return [];
  if (!config.raw && config.inheritedFrom && config.outputFolder === outputFolder) return [];
  return [{ path: configPath, old: config.raw, next: json({ ...config.data, output_folder: outputFolder }) }];
}

function variantLabel(variant) {
  return `${variant === 'core' ? 'Core' : 'Full'} (${variants[variant]} skills)`;
}

function platformLabels(tools) {
  return tools.map(id => platforms[id].label).join(', ');
}

function entryHints(tools) {
  const groups = new Map();
  for (const id of tools) {
    const { entry, label } = platforms[id];
    groups.set(entry, [...(groups.get(entry) ?? []), label]);
  }
  return [...groups].map(([entry, labels]) => `${labels.join(', ')}: ${entry}`);
}

const shellPath = path => `'${path.replaceAll("'", "'\\''")}'`;

async function choices(root, values, saved, config, interactive) {
  let variant = variantId(values.variant ?? saved.variant ?? 'core');
  let tools = values.tools === undefined ? saved.tools : toolIds(values.tools);
  let outputFolder = values['output-folder'] === undefined ? config.outputFolder : outputFolderValue(values['output-folder']);
  if (interactive) {
    showIntro(version, root);
    if (values.variant === undefined) {
      const options = Object.keys(variants).map(id => ({ id, label: variantLabel(id), detail: variantDetails[id] }));
      variant = variantId(await pick('Choose a package', options, [variant]));
    }
    showChoice('Package', variantLabel(variant));
    if (values.tools === undefined) {
      const options = platformIds.map(id => ({ id, label: platforms[id].label }));
      tools = toolIds(await pick('Choose platforms', options, tools ?? ['codex'], true));
    }
    showChoice('Platforms', platformLabels(tools));
    if (values['output-folder'] === undefined) {
      outputFolder = outputFolderValue(await askPath('Output folder', outputFolder));
    }
  }
  if (!tools) throw new Error('Choose at least one platform with --tools or use an interactive terminal.');
  return { variant, tools, outputFolder };
}

function bundle(variant, tools, options = {}) {
  const { global = false, root = '' } = options;
  const source = fileURLToPath(new URL(`../release/${variant}/`, import.meta.url));
  const files = new Map();
  const entries = readdirSync(source, { recursive: true, withFileTypes: true });
  for (const entry of entries.filter(entry => entry.isFile())) {
    const path = join(entry.parentPath, entry.name);
    files.set(`${payloadPath}/${relative(source, path).split(sep).join('/')}`, readFileSync(path));
  }
  if (files.get(`${payloadPath}/VERSION`)?.toString().trim() !== version) {
    throw new Error(`Bundled ${variant} version does not match ${version}.`);
  }

  const skills = [...files.keys()].filter(path => /^\.bstack\/plugin\/skills\/[^/]+\/SKILL\.md$/.test(path));
  if (skills.length !== variants[variant]) throw new Error(`Incomplete ${variant} skill bundle.`);
  const agentManifest = JSON.parse(files.get(`${payloadPath}/.claude-plugin/plugin.json`));
  const absPayloadPrefix = global ? `${root.split(sep).join('/')}/${payloadPath}/` : '';
  for (const directory of skillPaths(tools, global)) {
    for (const sourcePath of skills) {
      const name = posix.basename(posix.dirname(sourcePath));
      const target = `${directory}/${name}/SKILL.md`;
      const references = global ? absPayloadPrefix : posix.relative(posix.dirname(target), payloadPath) + '/';
      files.set(target, Buffer.from(files.get(sourcePath).toString().replaceAll('../../', references)));
    }
  }
  for (const id of tools) {
    const platform = platforms[id];
    const agentDir = global ? (platform.globalAgents ?? platform.agents) : platform.agents;
    const useAgentFlags = agentDir === '.agents/agents' ? (platform.agentFlags ?? '') : '';
    for (const agent of agentManifest.agents) {
      const name = posix.basename(agent, '.md');
      const agentSource = files.get(`${payloadPath}/${agent.slice(2)}`).toString();
      const descriptionMatch = agentSource.match(/^description:\s*"?([^"\n]+)"?$/m);
      const description = descriptionMatch?.[1]?.trim()
        ?? `Bstack ${name.replaceAll('-', ' ')}. Give it a focused task or read-only Party brief.`;
      if (id === 'codex') {
        const body = name === 'poteto' && !global
          ? readFileSync(new URL('./agents/bstack-poteto.toml', import.meta.url))
          : Buffer.from([
            `name = "bstack-${name}"`,
            `description = ${JSON.stringify(description)}`,
            'developer_instructions = """',
            global
              ? `Use the project-local ${payloadPath}/agents/${name}.md if present. Otherwise read your global role profile at ${absPayloadPrefix}agents/${name}.md.`
              : `Read ${payloadPath}/agents/${name}.md in the project root for your full BMAD persona, principles, and Bstack role rules.`,
            name === 'poteto'
              ? 'For Build steps, follow engineering/worker.md and engineering/poteto-mode.md within writable paths and return verification evidence. For a read-only Party brief (Writable: none), evaluate every numbered Candidate Option (Support/Concern/Reject) through implementation reality, the 24 engineering principles, and verification risk with zero file writes.'
              : name === 'matt'
                ? 'Follow agents/matt.md for Brownfield decision grilling, Wayfinder decision mapping, and Brownfield Party debates. Look up codebase facts read-only, never self-answer user decisions, and never edit product code or Sofia tickets.toml. For a read-only Party brief, evaluate every numbered Candidate Option (Support/Concern/Reject + legacy/one-way-door risks) with zero file writes.'
                : 'Complete the assigned scope and return the evidence to the calling session.\nFor a read-only Party brief, stay in character, evaluate every numbered Candidate Option (Support/Concern/Reject + trade-offs + preferred option or holdout), and make zero file writes or external actions.',
            '"""',
            '',
          ].join('\n'));
        files.set(`.codex/agents/bstack-${name}.toml`, body);
      } else if (agentDir) {
        const target = `${agentDir}/bstack-${name}.md`;
        const references = global ? absPayloadPrefix : posix.relative(posix.dirname(target), payloadPath) + '/';
        const body = agentSource
          .replaceAll('../', references).replace(/^name: ([^\n]+)$/m, `name: bstack-$1${useAgentFlags}`);
        files.set(target, Buffer.from(body));
      }
    }
  }
  return new Map([...files].sort(([a], [b]) => a.localeCompare(b, 'en')));
}

function plannedChanges(root, saved, files, settings, options = {}) {
  const { global = false, force = false } = options;
  const changes = [];
  if (settings.tools.includes('gemini') && !force) {
    // Gemini discovers both directories and prefers .agents/skills for duplicate names.
    const [sourceRoot, otherRoot] = usesSharedSkills(settings.tools, global) ? ['.agents', '.gemini'] : ['.gemini', '.agents'];
    for (const path of files.keys()) {
      if (!path.startsWith(`${sourceRoot}/skills/`)) continue;
      const alternate = otherRoot + path.slice(sourceRoot.length);
      if (!Object.hasOwn(saved.files, alternate) && stat(join(root, alternate))) {
        throw new Error(`Existing Gemini skill would conflict: ${alternate}`);
      }
    }
  }
  for (const path of new Set([...Object.keys(saved.files), ...files.keys()])) {
    const old = readProjectFile(root, path);
    const expected = saved.files[path];
    if (!force && old && (!expected || digest(old) !== expected)) {
      throw new Error(`Existing content would be replaced: ${path}`);
    }
    const next = files.get(path);
    if (next ? !old?.equals(next) : old) changes.push({ path, old, next });
  }
  const entries = Array.from(files, ([path, data]) => [path, digest(data)]);
  const next = json({ schema: 1, version, ...settings, files: Object.fromEntries(entries) });
  if (!saved.raw?.equals(next)) changes.push({ path: statePath, old: saved.raw, next });
  return changes;
}

function commit(root, lock, changes) {
  const applied = [];
  const createdDirectories = [];
  try {
    for (const [i, { next }] of changes.entries()) {
      if (next) writeFileSync(join(lock, `new-${i}`), next, { flag: 'wx' });
    }
    for (const [i, change] of changes.entries()) {
      const { path, old, next } = change;
      const current = readProjectFile(root, path);
      if ((old && !current?.equals(old)) || (!old && current)) {
        throw new Error(`File changed during installation: ${path}`);
      }
      const target = join(root, path);
      const created = mkdirSync(dirname(target), { recursive: true });
      if (created) {
        const parents = [];
        for (let parent = dirname(target); parent !== dirname(created); parent = dirname(parent)) parents.unshift(parent);
        createdDirectories.push(...parents);
      }
      const step = { target, backup: undefined, published: false };
      applied.push(step);
      if (old) {
        const backup = join(lock, `old-${i}`);
        renameSync(target, backup);
        step.backup = backup;
      }
      if (next) {
        linkSync(join(lock, `new-${i}`), target);
        step.published = true;
      }
    }
  } catch (error) {
    try {
      for (const step of applied.reverse()) {
        if (step.published) unlinkSync(step.target);
        if (step.backup) linkSync(step.backup, step.target);
      }
      for (const path of createdDirectories.reverse()) rmdirSync(path);
    } catch (rollbackError) {
      throw Object.assign(new Error(`${error.message}. Rollback stopped: ${rollbackError.message}. Backup files are in ${lock}.`),
        { keepBackup: true });
    }
    throw error;
  }
}

function withProjectLock(root, action) {
  const lock = join(root, lockPath);
  try {
    mkdirSync(lock);
  } catch (error) {
    if (error.code === 'EEXIST') throw new Error(`An installation or its recovery data is already at ${lock}.`);
    throw error;
  }
  let keepBackup = false;
  try {
    return action(lock);
  } catch (error) {
    keepBackup = error.keepBackup;
    throw error;
  } finally {
    if (!keepBackup) rmSync(lock, { recursive: true });
  }
}

function sameFile(before, after) {
  return before === undefined ? after === undefined : after !== undefined && before.equals(after);
}

async function install(root, values, saved, config, global = false) {
  const interactive = terminal && !values.yes &&
    (values.variant === undefined || values.tools === undefined || values['output-folder'] === undefined);
  const { outputFolder, ...settings } = await choices(root, values, saved, config, interactive);
  withProjectLock(root, lock => {
    const current = readState(root);
    const currentConfig = readConfig(root);
    if (!sameFile(saved.raw, current.raw) || !sameFile(config.raw, currentConfig.raw)) {
      throw new Error('Bstack settings changed. Run install again.');
    }
    const changes = [...configChanges(currentConfig, outputFolder),
      ...plannedChanges(root, current, bundle(settings.variant, settings.tools, { global, root }), settings, {
        global, force: Boolean(values.force),
      })];
    if (interactive && changes.length) console.log(global ? '\nApplying global setup...' : '\nApplying project setup...');
    commit(root, lock, changes);
    const removedPaths = changes.filter(c => !c.next).map(c => c.path);
    if (removedPaths.length) pruneEmptyDirs(root, removedPaths);
    const labels = platformLabels(settings.tools);
    const targetArg = global ? ' --global' : (values.directory === undefined ? '' : ` --directory ${shellPath(root)}`);
    if (interactive) {
      showSummary({
        updated: changes.length > 0,
        project: root,
        variant: `${variantLabel(settings.variant)} / v${version}`,
        platforms: labels,
        skillPaths: [...skillPaths(settings.tools, global)].join(', '),
        catalog: `${payloadPath}/CATALOG.md`,
        settings: configPath,
        outputFolder,
        entryHints: entryHints(settings.tools),
        verify: `status${targetArg}`,
        repeat: `install${targetArg} --variant ${settings.variant} --tools ${settings.tools.join(',')} --output-folder ${shellPath(outputFolder)} --yes`,
      });
    } else {
      console.log(`Bstack ${version} ${settings.variant} (${variants[settings.variant]} skills)${global ? ' [global]' : ''} — ${labels}`);
      console.log(changes.length ? `Installed in ${root}. Start a new session to reload skills.` : `Already up to date in ${root}.`);
      console.log(`Output folder: ${outputFolder}`);
    }
  });
}

function pruneEmptyDirs(root, removedPaths) {
  const dirs = new Set();
  for (const rel of removedPaths) {
    let dir = dirname(rel);
    while (dir && dir !== '.' && dir !== sep) {
      dirs.add(dir);
      dir = dirname(dir);
    }
  }
  const sorted = [...dirs].sort((a, b) => b.length - a.length);
  for (const rel of sorted) {
    const abs = join(root, rel);
    try {
      if (readdirSync(abs).length === 0) rmdirSync(abs);
    } catch {
      // Directory already absent or non-empty; leave untouched.
    }
  }
}

function uninstall(root, values, saved, global = false) {
  if (!saved.raw) throw new Error(`Bstack is not installed in ${root}.`);
  const force = Boolean(values.force);
  withProjectLock(root, lock => {
    const current = readState(root);
    if (!sameFile(saved.raw, current.raw)) {
      throw new Error('Bstack settings changed. Run uninstall again.');
    }
    const modified = [];
    const changes = [];
    for (const [path, expected] of Object.entries(current.files)) {
      const old = readProjectFile(root, path);
      if (!old) continue;
      if (!force && digest(old) !== expected) {
        modified.push(path);
        continue;
      }
      changes.push({ path, old, next: undefined });
    }
    if (modified.length) {
      throw new Error(`Modified managed files would be removed (use --force to override):\n${modified.join('\n')}`);
    }
    changes.push({ path: statePath, old: current.raw, next: undefined });
    commit(root, lock, changes);
    pruneEmptyDirs(root, changes.map(c => c.path));
    console.log(`Uninstalled Bstack ${current.version} ${current.variant}${global ? ' [global]' : ''} from ${root} (${changes.length - 1} managed files removed).`);
    console.log(`Preserved ${configPath} (if present) and your project artifacts.`);
  });
}

function status(root, saved, global = false) {
  if (!saved.raw) throw new Error(`Bstack is not installed in ${root}.`);
  console.log(`Bstack ${saved.version} ${saved.variant} (${variants[saved.variant]} skills)${global ? ' [global]' : ''} — ${saved.tools.join(', ')}`);
  console.log(root);
  const cfg = readConfig(root, { allowWorktreeInherit: !global });
  console.log(`Output folder: ${cfg.outputFolder}${cfg.inheritedFrom ? ` (inherited from ${cfg.inheritedFrom})` : ''}`);

  const expectedAgents = [...bundle(saved.variant, saved.tools, { global, root })].filter(([path]) => nativeAgentPath.test(path));
  const missingAgents = [];
  const differentAgents = [];
  for (const [path, contents] of expectedAgents) {
    if (!Object.hasOwn(saved.files, path)) missingAgents.push(path);
    else if (saved.files[path] !== digest(contents)) differentAgents.push(path);
  }

  const mismatches = Object.entries(saved.files).filter(([path, hash]) => {
    const data = readProjectFile(root, path);
    return !data || digest(data) !== hash;
  });
  const problems = [];
  if (saved.version !== version) problems.push(`Installed version ${saved.version} differs from CLI version ${version}.`);
  if (missingAgents.length) problems.push(`Agent files missing from the install manifest:\n${missingAgents.join('\n')}`);
  if (differentAgents.length) problems.push(`Installed agent definitions differ from this CLI:\n${differentAgents.join('\n')}`);
  if (mismatches.length) problems.push(`Missing or modified files:\n${mismatches.map(([path]) => path).join('\n')}`);
  if (problems.length) throw new Error(problems.join('\n'));

  console.log(`${Object.keys(saved.files).length} managed files verified, including ${expectedAgents.length} native agent definitions.`);
  const localCustom = listCustomOverrides(root);
  const inheritedCustom = cfg.inheritedFrom ? listCustomOverrides(cfg.inheritedFrom) : [];
  if (localCustom.length || inheritedCustom.length) {
    console.log(`Custom overrides: ${localCustom.length} local${inheritedCustom.length ? `, ${inheritedCustom.length} inherited from ${cfg.inheritedFrom}` : ''} (.bstack/custom/, preserved across updates).`);
  }
}

async function main() {
  const { positionals, values } = parseArgs({ allowPositionals: true, options: {
    directory: { type: 'string', short: 'd' }, variant: { type: 'string' }, tools: { type: 'string' },
    'output-folder': { type: 'string' },
    global: { type: 'boolean', short: 'g' }, force: { type: 'boolean', short: 'f' },
    yes: { type: 'boolean', short: 'y' }, 'list-tools': { type: 'boolean' },
    help: { type: 'boolean', short: 'h' }, version: { type: 'boolean', short: 'v' },
  } });
  if (values.version) return console.log(version);
  if (values.help || (!terminal && !positionals.length && !Object.keys(values).length)) return console.log(help);
  if (values['list-tools']) {
    for (const [id, platform] of Object.entries(platforms)) console.log(`${id}\t${platform.label}\t${platform.skills}`);
    return;
  }
  const [action = 'install'] = positionals;
  if (positionals.length > 1 || !['install', 'status', 'config', 'uninstall'].includes(action)) {
    throw new Error('Use install, status, config, or uninstall. See --help.');
  }
  if (values.global && values.directory !== undefined) {
    throw new Error('Cannot combine --global and --directory.');
  }
  if (action !== 'install' && (values.variant !== undefined || values.tools !== undefined || values.yes)) {
    throw new Error('Use install to select a package or platforms.');
  }
  if (values.force && action !== 'install' && action !== 'uninstall') {
    throw new Error('Use --force with install or uninstall.');
  }
  if ((action === 'status' || action === 'uninstall') && values['output-folder'] !== undefined) {
    throw new Error('Use config to change the output folder.');
  }
  const global = Boolean(values.global);
  const root = realpathSync(resolve(global ? homedir() : (values.directory ?? '.')));
  if (!stat(root).isDirectory()) throw new Error(`Choose an existing project directory: ${root}`);
  if (action === 'config') {
    const value = values['output-folder'];
    if (value === undefined) {
      const cfg = readConfig(root, { allowWorktreeInherit: !global });
      console.log(`Output folder: ${cfg.outputFolder}${cfg.inheritedFrom ? ` (inherited from ${cfg.inheritedFrom})` : ''}`);
    } else {
      const output = outputFolderValue(value);
      withProjectLock(root, lock => commit(root, lock, configChanges(readConfig(root, { allowWorktreeInherit: false }), output)));
      console.log(`Output folder: ${output}`);
    }
    return;
  }
  const saved = readState(root);
  if (action === 'install') return install(root, values, saved, readConfig(root, { allowWorktreeInherit: !global }), global);
  if (action === 'uninstall') return uninstall(root, values, saved, global);
  status(root, saved, global);
}

try {
  await main();
} catch (error) {
  console.error(`bstack: ${error.message}`);
  process.exitCode = error instanceof InstallCancelled ? 130 : 1;
}
