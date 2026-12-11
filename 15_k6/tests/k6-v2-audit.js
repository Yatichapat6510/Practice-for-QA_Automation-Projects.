// k6-v2-audit.js -- scan a folder for k6 v1 patterns that break (or warn) on k6 v2.
// Usage:  node k6-v2-audit.js [folder]     (default: current folder)
const fs = require('fs');
const path = require('path');

const RULES = [
  [/\bk6 login\b/, 'k6 login -> k6 cloud login'],
  [/\bk6 cloud (?!run\b|login\b|upload\b|test\b|project\b|load-zone\b|--help\b|-h\b)[\w./-]+\.(js|ts|tar)\b/, 'k6 cloud script.js -> k6 cloud run script.js'],
  [/--upload-only\b/, '--upload-only -> k6 cloud upload'],
  [/\bk6 (pause|resume|scale|status)\b/, 'k6 pause/resume/scale/status were removed in v2'],
  [/externally-controlled/, 'executor externally-controlled was removed in v2'],
  [/--no-summary\b/, '--no-summary -> --summary-mode=disabled'],
  [/summary-mode[= ]legacy/, 'summary mode legacy was removed (use compact | full | disabled)'],
  [/ext\.loadimpact|\bloadimpact\b(?!\/k6\b)/, 'options.ext.loadimpact -> options.cloud (loadimpact/config.json is not migrated)'],
  [/loadimpact\/k6/, 'docker image loadimpact/k6 -> grafana/k6'],
  [/k6\/experimental\/redis/, 'k6/experimental/redis -> k6/x/redis'],
  [/k6\/experimental\/browser/, 'k6/experimental/browser -> k6/browser'],
  [/k6\/experimental\/(grpc|timers|webcrypto|tracing)/, 'k6/experimental/<x> graduated or removed -> use k6/net/grpc, k6/timers, k6/crypto or the new equivalent'],
  [/k6\/experimental\/websockets/, 'k6/experimental/websockets is deprecated -> k6/websockets'],
  [/browser_web_vital_fid/, 'browser_web_vital_fid -> browser_web_vital_inp'],
  [/K6_OTEL_EXPORTER_TYPE/, 'K6_OTEL_EXPORTER_TYPE -> K6_OTEL_EXPORTER_PROTOCOL (grpc | http/protobuf)'],
  [/K6_OTEL_SINGLE_COUNTER_FOR_RATE/, 'K6_OTEL_SINGLE_COUNTER_FOR_RATE was removed (always a single counter)'],
  [/K6_BINARY_PROVISIONING|K6_ENABLE_COMMUNITY_EXTENSIONS/, 'removed: automatic extension resolution is on by default (disable with K6_AUTO_EXTENSION_RESOLUTION=false)'],
];

const EXT = new Set(['.js', '.mjs', '.ts', '.json', '.yml', '.yaml', '.md', '.sh', '.bat', '.cmd', '.ps1', '.env', '.txt', '.toml', '.html']);
const SKIP = new Set(['node_modules', '.git', 'dist', 'out']);

function* walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (EXT.has(path.extname(e.name).toLowerCase()) || e.name === 'Dockerfile') yield p;
  }
}

const root = process.argv[2] || '.';
let hits = 0, files = 0;
for (const f of walk(root)) {
  if (path.basename(f) === 'k6-v2-audit.js') continue;
  files++;
  const lines = fs.readFileSync(f, 'utf8').split(/\r?\n/);
  lines.forEach((ln, i) => {
    for (const [re, msg] of RULES) {
      if (re.test(ln)) { hits++; console.log(`${f}:${i + 1}  ${msg}\n      ${ln.trim().slice(0, 140)}`); }
    }
  });
}
console.log(`\nscanned ${files} files, ${hits} finding(s)`);
process.exit(hits ? 1 : 0);
