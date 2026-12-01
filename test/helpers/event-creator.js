'use strict';

module.exports = {
    /**
     * Create an object which mimics a `MediaError` instance.
     *
     * @param {number} code
     * @param {string} [message]
     * @returns {Object}
     */
    createMediaError: function (code, message) {
        return {
            code: code,
            message: message === undefined ? '' : message,

            MEDIA_ERR_ABORTED: 1,
            MEDIA_ERR_NETWORK: 2,
            MEDIA_ERR_DECODE: 3,
            MEDIA_ERR_SRC_NOT_SUPPORTED: 4
        };
    },

    /**
     * Create an object which mimics the `error` event of a `<video>` element.
     *
     * @param {number} code
     * @param {string} [message]
     * @returns {Object}
     */
    create: function (code, message) {
        return {
            target: {
                error: this.createMediaError(code, message)
            }
        };
    }
};
