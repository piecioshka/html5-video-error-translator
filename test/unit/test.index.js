'use strict';

var Creator = require('../helpers/event-creator');
var lib = require('../../');
var translate = lib.translate;
var describeError = lib.describe;

var DESCRIPTIONS = {
    1: "MEDIA_ERR_ABORTED (1) The fetching process for the media resource was aborted by the user agent at the user's request.",
    2: 'MEDIA_ERR_NETWORK (2) A network error of some description caused the user agent to stop fetching the media resource, after the resource was established to be usable.',
    3: 'MEDIA_ERR_DECODE (3) An error of some description occurred while decoding the media resource, after the resource was established to be usable.',
    4: 'MEDIA_ERR_SRC_NOT_SUPPORTED (4) The media resource indicated by the src attribute was not suitable.'
};

describe('translate()', function () {
    it('should throw a TypeError for unsupported input', function () {
        [
            undefined,
            null,
            {},
            { target: {} },
            { target: { error: null } },
            { target: { error: {} } },
            'MEDIA_ERR_DECODE',
            NaN,
            1.5
        ].forEach(function (input) {
            expect(function () {
                return translate(input);
            }).toThrowError(TypeError, /html5-video-error-translator/);
        });
    });

    it('should return the same text as before for an event without message', function () {
        [1, 2, 3, 4].forEach(function (code) {
            expect(translate(Creator.create(code))).toBe(DESCRIPTIONS[code]);
        });
        expect(translate(Creator.create(100))).toBe('MEDIA_ERR_UNKNOWN (100)');
    });

    it('should accept a MediaError directly', function () {
        [1, 2, 3, 4].forEach(function (code) {
            expect(translate(Creator.createMediaError(code))).toBe(DESCRIPTIONS[code]);
        });
    });

    it('should accept a numeric error code', function () {
        [1, 2, 3, 4].forEach(function (code) {
            expect(translate(code)).toBe(DESCRIPTIONS[code]);
        });
        expect(translate(0)).toBe('MEDIA_ERR_UNKNOWN (0)');
        expect(translate(100)).toBe('MEDIA_ERR_UNKNOWN (100)');
    });

    it('should append a non-empty MediaError message', function () {
        var message = 'PIPELINE_ERROR_DECODE: video decoder reinitialization failed';

        expect(translate(Creator.create(3, message))).toBe(
            DESCRIPTIONS[3] + ' Details: ' + message
        );
        expect(translate(Creator.createMediaError(3, message))).toBe(
            DESCRIPTIONS[3] + ' Details: ' + message
        );
        expect(translate(Creator.create(100, 'Oops'))).toBe(
            'MEDIA_ERR_UNKNOWN (100) Details: Oops'
        );
    });

    it('should ignore a blank message', function () {
        expect(translate(Creator.create(2, '   '))).toBe(DESCRIPTIONS[2]);
    });
});

describe('describe()', function () {
    it('should return a structured description for an event', function () {
        expect(describeError(Creator.create(4, 'Format error'))).toEqual({
            name: 'MEDIA_ERR_SRC_NOT_SUPPORTED',
            code: 4,
            description:
                'The media resource indicated by the src attribute was not suitable.',
            message: 'Format error'
        });
    });

    it('should return a structured description for a MediaError and a code', function () {
        expect(describeError(Creator.createMediaError(1)).name).toBe('MEDIA_ERR_ABORTED');
        expect(describeError(2)).toEqual({
            name: 'MEDIA_ERR_NETWORK',
            code: 2,
            description:
                'A network error of some description caused the user agent to stop fetching the media resource, after the resource was established to be usable.',
            message: ''
        });
    });

    it('should describe an unknown code', function () {
        expect(describeError(100)).toEqual({
            name: 'MEDIA_ERR_UNKNOWN',
            code: 100,
            description: '',
            message: ''
        });
    });

    it('should throw a TypeError for unsupported input', function () {
        expect(function () {
            return describeError({});
        }).toThrowError(TypeError);
    });
});
