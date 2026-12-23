import { spawn } from 'node:child_process';
import { watch } from 'node:fs';

const DELAY_MS = 300;

const TASKS = {
  assets: { script: 'tools/publish-assets.mjs', dirs: ['assets/uploads'] },
  search: { script: 'tools/build-search-index.mjs', dirs: ['content'] },
};

const running = new Map();
const pending = new Set();
const timers = new Map();

function run(name) {
  if (running.has(name)) {
    pending.add(name);
    return;
  }
  const started = Date.now();
  const child = spawn(process.execPath, [TASKS[name].script], { stdio: 'inherit' });
  running.set(name, child);
  child.on('exit', (code) => {
    running.delete(name);
    const outcome = code === 0 ? 'done' : `failed with exit code ${code}`;
    console.log(`[dev:watch] ${name} ${outcome} in ${Date.now() - started}ms`);
    if (pending.delete(name)) run(name);
  });
}

function schedule(name, file) {
  clearTimeout(timers.get(name));
  timers.set(
    name,
    setTimeout(() => {
      console.log(`[dev:watch] ${file} changed, running ${name}`);
      run(name);
    }, DELAY_MS),
  );
}

const watchers = Object.entries(TASKS).flatMap(([name, { dirs }]) =>
  dirs.map((dir) =>
    watch(dir, { recursive: true }, (_event, file) => {
      if (!file || file.endsWith('.DS_Store')) return;
      schedule(name, `${dir}/${file}`);
    }),
  ),
);

const next = spawn('npm', ['run', 'dev'], { stdio: 'inherit' });

function stop(signal) {
  for (const watcher of watchers) watcher.close();
  for (const child of running.values()) child.kill(signal);
  next.kill(signal);
}

process.on('SIGINT', () => stop('SIGINT'));
process.on('SIGTERM', () => stop('SIGTERM'));
next.on('exit', (code) => {
  for (const watcher of watchers) watcher.close();
  process.exit(code ?? 0);
});
