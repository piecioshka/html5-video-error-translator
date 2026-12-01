import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const IMPORT_PATTERN = /(?:import|export)\s[^'"]*?from\s*['"]([^'"]+)['"]|import\s*['"]([^'"]+)['"]/g;
const COMMONJS_PATTERN = /\brequire\s*\(|\bmodule\.exports\b|\bexports\.|\bcreateRequire\b/;

// Walk the relative import graph starting from `entry`, like a browser does.
function collectModuleGraph(entry) {
    const seen = new Set();
    const queue = [path.join(ROOT, entry)];

    while (queue.length) {
        const file = queue.shift();
        if (seen.has(file)) {
            continue;
        }
        seen.add(file);
        const source = fs.readFileSync(file, 'utf8');
        for (const match of source.matchAll(IMPORT_PATTERN)) {
            const specifier = match[1] || match[2];
            expect(specifier.startsWith('.')).withContext(`${file}: ${specifier}`).toBe(true);
            queue.push(path.resolve(path.dirname(file), specifier));
        }
    }

    return [...seen].map((file) => ({
        file: path.relative(ROOT, file),
        source: fs.readFileSync(file, 'utf8')
    }));
}

describe('Native ES module (browser without a bundler)', function () {
    it('should load index.mjs without touching CommonJS files', function () {
        const graph = collectModuleGraph('index.mjs');

        expect(graph.length).toBeGreaterThan(1);
        graph.forEach(({ file, source }) => {
            expect(file.endsWith('.mjs')).withContext(file).toBe(true);
            expect(COMMONJS_PATTERN.test(source)).withContext(file).toBe(false);
        });
    });

    it('should expose translate() and describe() from src/index.mjs', async function () {
        const esm = await import('../../src/index.mjs');

        expect(esm.translate(3)).toContain('MEDIA_ERR_DECODE (3)');
        expect(esm.describe(4).name).toBe('MEDIA_ERR_SRC_NOT_SUPPORTED');
    });

    it('should behave exactly like the CommonJS build', async function () {
        const esm = await import('../../src/index.mjs');
        const cjs = require('../../src/index.js');
        const inputs = [0, 1, 2, 3, 4, 100, { code: 3, message: ' bad codec ' }, { target: { error: { code: 2 } } }];

        inputs.forEach((input) => {
            expect(esm.translate(input)).toBe(cjs.translate(input));
            expect(esm.describe(input)).toEqual(cjs.describe(input));
        });
    });

    it('should keep the generated CommonJS file in sync with the ESM source', async function () {
        const { toCommonJS } = await import('../../scripts/build-cjs.mjs');
        const source = fs.readFileSync(path.join(ROOT, 'src/index.mjs'), 'utf8');
        const generated = fs.readFileSync(path.join(ROOT, 'src/index.js'), 'utf8');

        expect(generated).withContext('run `npm run build`').toBe(toCommonJS(source));
    });
});
