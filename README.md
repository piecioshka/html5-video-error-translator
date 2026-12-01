# html5-video-error-translator

[![node version](https://img.shields.io/node/v/html5-video-error-translator.svg)](https://www.npmjs.com/package/html5-video-error-translator)
[![npm version](https://badge.fury.io/js/html5-video-error-translator.svg)](https://badge.fury.io/js/html5-video-error-translator)
[![downloads count](https://img.shields.io/npm/dt/html5-video-error-translator.svg)](https://www.npmjs.com/package/html5-video-error-translator)
[![size](https://packagephobia.com/badge?p=html5-video-error-translator)](https://packagephobia.com/result?p=html5-video-error-translator)
[![license](https://img.shields.io/npm/l/html5-video-error-translator.svg)](https://piecioshka.mit-license.org)
[![github-ci](https://github.com/piecioshka/html5-video-error-translator/actions/workflows/ci.yml/badge.svg)](https://github.com/piecioshka/html5-video-error-translator/actions/workflows/ci.yml)

🔨 Translate HTML5 `<video>` error code to string

## Usage

Installation:

```bash
npm install html5-video-error-translator
```

```javascript
// CommonJS
const { translate, describe } = require('html5-video-error-translator');
// ES modules
// import { translate, describe } from 'html5-video-error-translator';

const videoElement = document.querySelector('video#my-video');

// Pass the `error` event
videoElement.addEventListener('error', (evt) => {
    console.log(translate(evt));
    // MEDIA_ERR_SRC_NOT_SUPPORTED (4) The media resource indicated by the src attribute was not suitable. Details: <browser message>
});

// ...or the `MediaError` itself
if (videoElement.error) {
    console.log(translate(videoElement.error));
}

// ...or just the code (1-4)
console.log(translate(3)); // MEDIA_ERR_DECODE (3) An error of some description occurred ...
```

`translate()` returns the error name, code and description. When the browser puts details in `MediaError.message`, they are appended after `Details:`.

Use `describe()` when you want to log the fields separately:

```javascript
videoElement.addEventListener('error', (evt) => {
    const { name, code, description, message } = describe(evt);
    console.error(name, code, message);
});
```

Codes outside 1-4 are reported as `MEDIA_ERR_UNKNOWN` with an empty `description`. Any other input (e.g. an event without `target.error`, like an `error` event fired on a `<source>` element) throws a `TypeError`.

TypeScript types are included.

### Browser without a bundler

`index.mjs` is a native ES module, so it works directly in `<script type="module">`:

```html
<script type="module">
    import { translate } from './node_modules/html5-video-error-translator/index.mjs';
    // ...or from a CDN:
    // import { translate } from 'https://cdn.jsdelivr.net/npm/html5-video-error-translator@1/index.mjs';

    document.querySelector('video').addEventListener('error', (evt) => {
        console.error(translate(evt));
    });
</script>
```

## License

[The MIT License](https://piecioshka.mit-license.org) @ 2026
