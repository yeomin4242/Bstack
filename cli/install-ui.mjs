import { emitKeypressEvents } from 'node:readline';
import { createInterface } from 'node:readline/promises';

const { stdin, stdout } = process;
const banner = String.raw` ____   ____ _____  _    ____ _  __
| __ ) / ___|_   _|/ \  / ___| |/ /
|  _ \ \___ \ | | / _ \| |   | ' /
| |_) | ___) || |/ ___ \ |___| . \
|____/ |____/ |_/_/   \_\____|_|\_\
`.trimEnd();

const graphical = () => process.env.TERM !== 'dumb' && (stdout.rows ?? 24) >= 10;
const accent = text => graphical() && !Object.hasOwn(process.env, 'NO_COLOR')
  ? `\x1b[1;36m${text}\x1b[0m` : text;

export class InstallCancelled extends Error {}

export function showIntro(version, project) {
  if (graphical() && (stdout.columns ?? 80) >= 38) console.log(`\n${accent(banner)}`);
  console.log(`\n${accent(`Bstack Installer ${version}`)}`);
  console.log(`Project  ${project}\n`);
}

export function showChoice(label, value) {
  console.log(`${accent(label)}  ${value}`);
}

export function showSummary({ updated, project, variant, platforms, skillPaths, catalog, settings, outputFolder, entryHints, verify, repeat }) {
  console.log(`\n${accent(updated ? 'Installation complete' : 'Already up to date')}`);
  console.log(`  Project     ${project}`);
  console.log(`  Package     ${variant}`);
  console.log(`  Platforms   ${platforms}`);
  console.log(`  Skills      ${skillPaths}`);
  console.log(`  Catalog     ${catalog}`);
  console.log(`  Settings    ${settings}`);
  console.log(`  Output      ${outputFolder}`);
  console.log('\n  Next        Open a new session in this project and use:');
  for (const hint of entryHints) console.log(`              ${hint}`);
  console.log('\n  Run the same Bstack launcher with these arguments:');
  console.log(`  Verify      ${verify}`);
  console.log(`  Reinstall   ${repeat}`);
}

export async function askPath(label, initial) {
  const input = createInterface({ input: stdin, output: stdout, terminal: false });
  try {
    return (await input.question(`${label} [${initial}]: `)).trim() || initial;
  } finally {
    input.close();
  }
}

export async function pick(label, options, initial, multiple = false) {
  if (!graphical()) {
    const input = createInterface({ input: stdin, output: stdout, terminal: false });
    try {
      for (const option of options) {
        if (option.detail) console.log(`  ${option.id}: ${option.detail}`);
      }
      const ids = options.map(option => option.id).join(', ');
      return (await input.question(`${label} (${ids}) [${initial.join(',')}]: `)).trim() || initial.join(',');
    } finally {
      input.close();
    }
  }

  const selected = new Set(initial);
  let focused = Math.max(0, options.findIndex(option => selected.has(option.id)));
  let drawn = 0;
  let missing = false;
  const rawMode = stdin.isRaw;
  emitKeypressEvents(stdin);

  return new Promise((resolve, reject) => {
    function redraw() {
      if (drawn) stdout.write(`\x1b[${drawn}A`);
      const hint = missing ? 'Select at least one platform.' : multiple
        ? 'Up/Down move | Space toggle | Enter continue | Esc cancel'
        : 'Up/Down move | Enter continue | Esc cancel';
      const choices = options.flatMap((option, index) => {
        const cursor = index === focused ? '>' : ' ';
        const marker = multiple ? (selected.has(option.id) ? '[x]' : '[ ]') : '';
        const choice = `  ${cursor} ${marker ? `${marker} ` : ''}${option.label}`;
        const row = { text: choice, highlight: index === focused };
        return option.detail ? [row, { text: `      ${option.detail}` }] : [row];
      });
      const lines = [{ text: label, highlight: true }, ...choices, { text: `  ${hint}` }];
      const width = Math.max(1, (stdout.columns ?? 80) - 1);
      for (const { text, highlight } of lines) {
        const clipped = text.slice(0, width);
        stdout.write(`\r\x1b[2K${highlight ? accent(clipped) : clipped}\r\n`);
      }
      drawn = lines.length;
    }

    function close() {
      stdin.off('keypress', onKey);
      stdin.off('end', cancel);
      stdout.off('resize', redraw);
      stdin.setRawMode(rawMode);
      stdin.pause();
      stdout.write(`\x1b[${drawn}A\r\x1b[J\x1b[?25h`);
    }

    function cancel() {
      close();
      reject(new InstallCancelled('Installation cancelled.'));
    }

    function onKey(_, key = {}) {
      const option = options[focused];
      if (key.name === 'escape' || (key.ctrl && ['c', 'd'].includes(key.name))) return cancel();
      if (key.name === 'return' || key.name === 'enter') {
        if (multiple && !selected.size) {
          missing = true;
          return redraw();
        }
        close();
        return resolve(multiple ? [...selected].join(',') : option.id);
      }
      if (key.name === 'up') focused = (focused + options.length - 1) % options.length;
      else if (key.name === 'down') focused = (focused + 1) % options.length;
      else if (multiple && key.name === 'space') {
        if (selected.has(option.id)) selected.delete(option.id);
        else selected.add(option.id);
      } else return;
      missing = false;
      redraw();
    }

    stdin.setRawMode(true);
    stdin.on('keypress', onKey);
    stdin.once('end', cancel);
    stdout.on('resize', redraw);
    stdout.write('\x1b[?25l');
    redraw();
    stdin.resume();
  });
}
