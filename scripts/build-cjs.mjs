// Generate the CommonJS build `src/index.js` from the ES module source `src/index.mjs`.
// The source may only use `export function name(...)` declarations and no imports,
// which keeps this transform trivial and dependency-free.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE = path.join(ROOT, 'src/index.mjs');
const TARGET = path.join(ROOT, 'src/index.js');
const EXPORT_FUNCTION = /^export function ([A-Za-z_$][\w$]*)/gm;

export function toCommonJS(source) {
    const names = [...source.matchAll(EXPORT_FUNCTION)].map((match) => match[1]);
    const body = source.replace(EXPORT_FUNCTION, 'function $1');

    if (names.length === 0 || /^\s*(import|export)\b/m.test(body)) {
        throw new Error('build-cjs: src/index.mjs may only contain `export function` declarations');
    }

    const exportsList = names.map((name) => `    ${name}: ${name}`).join(',\n');

    return (
        '// Generated from src/index.mjs by scripts/build-cjs.mjs - do not edit.\n' +
        "'use strict';\n\n" +
        body.trimEnd() +
        '\n\nmodule.exports = {\n' +
        exportsList +
        '\n};\n'
    );
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    fs.writeFileSync(TARGET, toCommonJS(fs.readFileSync(SOURCE, 'utf8')));
    console.log('build-cjs: wrote src/index.js');
}
