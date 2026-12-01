// Generated from src/index.mjs by scripts/build-cjs.mjs - do not edit.
'use strict';

// Codes and descriptions of `MediaError`, as defined by the HTML specification.
var MEDIA_ERRORS = {
    1: {
        name: 'MEDIA_ERR_ABORTED',
        description:
            "The fetching process for the media resource was aborted by the user agent at the user's request."
    },
    2: {
        name: 'MEDIA_ERR_NETWORK',
        description:
            'A network error of some description caused the user agent to stop fetching the media resource, after the resource was established to be usable.'
    },
    3: {
        name: 'MEDIA_ERR_DECODE',
        description:
            'An error of some description occurred while decoding the media resource, after the resource was established to be usable.'
    },
    4: {
        name: 'MEDIA_ERR_SRC_NOT_SUPPORTED',
        description:
            'The media resource indicated by the src attribute was not suitable.'
    }
};

var UNKNOWN_NAME = 'MEDIA_ERR_UNKNOWN';

function isCode(value) {
    return typeof value === 'number' && isFinite(value) && Math.floor(value) === value;
}

function isMediaErrorLike(value) {
    return Boolean(value) && typeof value === 'object' && isCode(value.code);
}

function unsupportedInput() {
    return new TypeError(
        'html5-video-error-translator: expected an `error` event of a media element ' +
            '(with `target.error`), a `MediaError` or a numeric error code'
    );
}

/**
 * Extract `{ code, message }` from an event, a `MediaError` or a numeric code.
 *
 * @param {Event|MediaError|number} input
 * @returns {{ code: number, message: string }}
 */
function normalize(input) {
    var error = null;

    if (isCode(input)) {
        return { code: input, message: '' };
    }

    if (isMediaErrorLike(input)) {
        error = input;
    } else if (input && typeof input === 'object' && input.target && isMediaErrorLike(input.target.error)) {
        error = input.target.error;
    }

    if (!error) {
        throw unsupportedInput();
    }

    var message = typeof error.message === 'string' ? error.message.trim() : '';

    return { code: error.code, message: message };
}

/**
 * Return a structured description of an HTML5 media error.
 *
 * @param {Event|MediaError|number} input Payload of the `error` event of a
 *     `<video>`/`<audio>` element, its `error` property (`MediaError`) or the error code.
 * @returns {{ name: string, code: number, description: string, message: string }}
 * @throws {TypeError} When the input is none of the above.
 */
function describe(input) {
    var normalized = normalize(input);
    var known = MEDIA_ERRORS[normalized.code];

    return {
        name: known ? known.name : UNKNOWN_NAME,
        code: normalized.code,
        description: known ? known.description : '',
        message: normalized.message
    };
}

/**
 * Return a human-readable description of an HTML5 media error.
 *
 * @param {Event|MediaError|number} input Payload of the `error` event of a
 *     `<video>`/`<audio>` element, its `error` property (`MediaError`) or the error code.
 * @returns {string}
 * @throws {TypeError} When the input is none of the above.
 */
function translate(input) {
    var info = describe(input);
    var text = info.name + ' (' + info.code + ')';

    if (info.description) {
        text += ' ' + info.description;
    }

    if (info.message) {
        text += ' Details: ' + info.message;
    }

    return text;
}

module.exports = {
    describe: describe,
    translate: translate
};
