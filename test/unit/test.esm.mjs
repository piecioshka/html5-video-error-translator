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

    it('should expose the same functions as the CommonJS entry', function () {
        expect(translate).toBe(cjs.translate);
        expect(describeError).toBe(cjs.describe);
        expect(defaultExport).toBe(cjs);
    });
});
