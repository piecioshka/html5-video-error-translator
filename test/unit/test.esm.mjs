import defaultExport, { translate, describe as describeError } from 'html5-video-error-translator';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const cjs = require('html5-video-error-translator');

describe('ESM entry', function () {
    it('should expose named exports', function () {
        expect(typeof translate).toBe('function');
        expect(typeof describeError).toBe('function');
        expect(translate(3)).toContain('MEDIA_ERR_DECODE (3)');
        expect(describeError(4).name).toBe('MEDIA_ERR_SRC_NOT_SUPPORTED');
    });

    it('should expose a default export with the same API as the CommonJS entry', function () {
        expect(Object.keys(defaultExport).sort()).toEqual(Object.keys(cjs).sort());
        expect(defaultExport.translate).toBe(translate);
        expect(defaultExport.describe).toBe(describeError);
        expect(translate(3)).toBe(cjs.translate(3));
        expect(describeError(4)).toEqual(cjs.describe(4));
    });
});
