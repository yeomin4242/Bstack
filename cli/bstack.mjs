#!/usr/bin/env node
import { createHash } from 'node:crypto';
import {
  linkSync, lstatSync, mkdirSync, readFileSync, readdirSync, realpathSync,
  renameSync, rmdirSync, rmSync, unlinkSync, writeFileSync,
} from 'node:fs';
import { dirname, join, posix, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { InstallCancelled, askPath, pick, showChoice, showIntro, showSummary } from './install-ui.mjs';

const packageFile = new URL('../package.json', import.meta.url);
const { version } = JSON.parse(readFileSync(packageFile));
const variants = { core: 30, full: 38 };
const variantDetails = {
  core: 'Research, PRD, UX, architecture, tickets, build, QA and shipping.',
  full: 'Adds Arena, Swarm, Formal, Reflect, Party, Shard, Eval and Customize.',
};
const sharedSkillsPath = '.agents/skills';
const platforms = {
  codex: { label: 'Codex', skills: sharedSkillsPath, entry: '$bstack' },
  'claude-code': { label: 'Claude Code', skills: '.claude/skills', agents: '.claude/agents', entry: '/bstack' },
  cursor: { label: 'Grok Build (Cursor)', skills: '.cursor/skills', agents: '.cursor/agents', sharedSkills: true, entry: '/bstack' },
  antigravity: {
    label: 'Google Antigravity (agy)', skills: sharedSkillsPath, agents: '.agents/agents', entry: '/bstack',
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
const managedPath = /^(?:\.bstack\/plugin\/(?:[\w.-]+\/)*[\w.-]+|\.(?:agents|claude|cursor|gemini)\/skills\/bstack(?:-[a-z0-9-]+)?\/SKILL\.md)$/;
const nativeAgentPath = /^\.(?:codex\/agents\/bstack-[a-z-]+\.toml|(?:agents|claude|cursor|gemini)\/agents\/bstack-[a-z-]+\.md)$/;
const help = `Bstack ${version}

  bstack [install] [--directory PATH] [--variant core|full] [--tools ID,ID]
                   [--output-folder PATH] [--yes]
  bstack install --list-tools
  bstack status [--directory PATH]
  bstack config [--directory PATH] [--output-folder PATH]

Run bstack in a terminal to choose a package and platforms. For a fresh
non-interactive install, use --yes --tools. Core is the default. On reinstall,
omitted choices reuse the saved settings. --tools selects the complete list.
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

function usesSharedSkills(tools) {
  return tools.some(id => platforms[id].skills === sharedSkillsPath);
}

function skillPaths(tools) {
  const useShared = usesSharedSkills(tools);
  return new Set(tools.map(id => {
    const platform = platforms[id];
    return platform.sharedSkills && useShared ? sharedSkillsPath : platform.skills;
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

function readConfig(root) {
  const raw = readProjectFile(root, configPath);
  const data = raw ? JSON.parse(raw) : {};
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error(`Invalid object in ${configPath}.`);
  const outputFolder = Object.hasOwn(data, 'output_folder') ? outputFolderValue(data.output_folder) : defaultOutputFolder;
  return { raw, data, outputFolder };
}

function configChanges(config, outputFolder) {
  if (config.data.output_folder === outputFolder) return [];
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

function bundle(variant, tools) {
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
  for (const directory of skillPaths(tools)) {
    for (const sourcePath of skills) {
      const name = posix.basename(posix.dirname(sourcePath));
      const target = `${directory}/${name}/SKILL.md`;
      const references = posix.relative(posix.dirname(target), payloadPath) + '/';
      files.set(target, Buffer.from(files.get(sourcePath).toString().replaceAll('../../', references)));
    }
  }
  for (const id of tools) {
    const platform = platforms[id];
    for (const agent of agentManifest.agents) {
      const name = posix.basename(agent, '.md');
      if (id === 'codex') {
        const body = name === 'poteto'
          ? readFileSync(new URL('./agents/bstack-poteto.toml', import.meta.url))
          : Buffer.from([
            `name = "bstack-${name}"`,
            `description = "Bstack ${name.replaceAll('-', ' ')}. Give it a focused task or read-only Party brief."`,
            'developer_instructions = """',
            `Read ${payloadPath}/agents/${name}.md in the project root for your Bstack role.`,
            'Complete the assigned scope and return the evidence to the calling session.',
            'For a read-only brief, report findings without changing files or taking external actions.',
            '"""',
            '',
          ].join('\n'));
        files.set(`.codex/agents/bstack-${name}.toml`, body);
      } else if (platform.agents) {
        const target = `${platform.agents}/bstack-${name}.md`;
        const references = posix.relative(posix.dirname(target), payloadPath) + '/';
        const body = files.get(`${payloadPath}/${agent.slice(2)}`).toString()
          .replaceAll('../', references).replace(/^name: ([^\n]+)$/m, `name: bstack-$1${platform.agentFlags ?? ''}`);
        files.set(target, Buffer.from(body));
      }
    }
  }
  return new Map([...files].sort(([a], [b]) => a.localeCompare(b, 'en')));
}

function plannedChanges(root, saved, files, settings) {
  const changes = [];
  if (settings.tools.includes('gemini')) {
    // Gemini discovers both directories and prefers .agents/skills for duplicate names.
    const [sourceRoot, otherRoot] = usesSharedSkills(settings.tools) ? ['.agents', '.gemini'] : ['.gemini', '.agents'];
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
    if (old && (!expected || digest(old) !== expected)) {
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

async function install(root, values, saved, config) {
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
      ...plannedChanges(root, current, bundle(settings.variant, settings.tools), settings)];
    if (interactive && changes.length) console.log('\nApplying project setup...');
    commit(root, lock, changes);
    const labels = platformLabels(settings.tools);
    if (interactive) {
      const directoryArg = values.directory === undefined ? '' : ` --directory ${shellPath(root)}`;
      showSummary({
        updated: changes.length > 0,
        project: root,
        variant: `${variantLabel(settings.variant)} / v${version}`,
        platforms: labels,
        skillPaths: [...skillPaths(settings.tools)].join(', '),
        catalog: `${payloadPath}/CATALOG.md`,
        settings: configPath,
        outputFolder,
        entryHints: entryHints(settings.tools),
        verify: `status${directoryArg}`,
        repeat: `install${directoryArg} --variant ${settings.variant} --tools ${settings.tools.join(',')} --output-folder ${shellPath(outputFolder)} --yes`,
      });
    } else {
      console.log(`Bstack ${version} ${settings.variant} (${variants[settings.variant]} skills) — ${labels}`);
      console.log(changes.length ? `Installed in ${root}. Start a new session in this project.` : `Already up to date in ${root}.`);
      console.log(`Output folder: ${outputFolder}`);
    }
  });
}

function status(root, saved) {
  if (!saved.raw) throw new Error(`Bstack is not installed in ${root}.`);
  console.log(`Bstack ${saved.version} ${saved.variant} (${variants[saved.variant]} skills) — ${saved.tools.join(', ')}`);
  console.log(root);
  console.log(`Output folder: ${readConfig(root).outputFolder}`);

  const expectedAgents = [...bundle(saved.variant, saved.tools)].filter(([path]) => nativeAgentPath.test(path));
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
}

async function main() {
  const { positionals, values } = parseArgs({ allowPositionals: true, options: {
    directory: { type: 'string', short: 'd' }, variant: { type: 'string' }, tools: { type: 'string' },
    'output-folder': { type: 'string' },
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
  if (positionals.length > 1 || !['install', 'status', 'config'].includes(action)) {
    throw new Error('Use install, status, or config. See --help.');
  }
  if (action !== 'install' && (values.variant !== undefined || values.tools !== undefined || values.yes)) {
    throw new Error('Use install to select a package or platforms.');
  }
  if (action === 'status' && values['output-folder'] !== undefined) throw new Error('Use config to change the output folder.');
  const root = realpathSync(resolve(values.directory ?? '.'));
  if (!stat(root).isDirectory()) throw new Error(`Choose an existing project directory: ${root}`);
  if (action === 'config') {
    const value = values['output-folder'];
    if (value === undefined) {
      console.log(`Output folder: ${readConfig(root).outputFolder}`);
    } else {
      const output = outputFolderValue(value);
      withProjectLock(root, lock => commit(root, lock, configChanges(readConfig(root), output)));
      console.log(`Output folder: ${output}`);
    }
    return;
  }
  const saved = readState(root);
  if (action === 'install') return install(root, values, saved, readConfig(root));
  status(root, saved);
}

try {
  await main();
} catch (error) {
  console.error(`bstack: ${error.message}`);
  process.exitCode = error instanceof InstallCancelled ? 130 : 1;
}
