/** Object with the shape of `MediaError` (the `error` property of `<video>`/`<audio>`). */
export interface MediaErrorLike {
    readonly code: number;
    readonly message?: string;
}

/** Object with the shape of the `error` event of a media element. */
export interface MediaErrorEventLike {
    readonly target: { readonly error: MediaErrorLike | null } | null;
}

/** Everything accepted by `translate()` and `describe()`. */
export type MediaErrorInput = Event | MediaErrorEventLike | MediaErrorLike | number;

export type MediaErrorName =
    | 'MEDIA_ERR_ABORTED'
    | 'MEDIA_ERR_NETWORK'
    | 'MEDIA_ERR_DECODE'
    | 'MEDIA_ERR_SRC_NOT_SUPPORTED'
    | 'MEDIA_ERR_UNKNOWN';

export interface MediaErrorDescription {
    /** Constant name, `MEDIA_ERR_UNKNOWN` for codes outside 1-4. */
    name: MediaErrorName;
    code: number;
    /** Description from the HTML specification, empty for unknown codes. */
    description: string;
    /** Trimmed `MediaError.message` provided by the browser, empty when missing. */
    message: string;
}

/**
 * Return a human-readable description of an HTML5 media error.
 *
 * @throws {TypeError} When the input is not an event with `target.error`, a `MediaError` or an integer code.
 */
export function translate(input: MediaErrorInput): string;

/**
 * Return a structured description of an HTML5 media error.
 *
 * @throws {TypeError} When the input is not an event with `target.error`, a `MediaError` or an integer code.
 */
export function describe(input: MediaErrorInput): MediaErrorDescription;
