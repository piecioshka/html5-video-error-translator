// Native ES module entry: works in Node and directly in browsers (`<script type="module">`).
import { translate, describe } from './src/index.mjs';

export { translate, describe };
export default { translate: translate, describe: describe };
