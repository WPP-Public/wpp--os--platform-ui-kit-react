import type { AriaProps } from '../types/index.js';
/**
 * Turns a component's `ariaProps` into the HTML attributes they stand for, ready to spread on
 * the element that should carry them:
 *
 *   getAriaProps({ label: 'More options', expanded: false, role: 'menu' })
 *   // → { 'aria-label': 'More options', 'aria-expanded': 'false', role: 'menu' }
 *
 * Every key becomes `aria-<key>` but `role`, which stays `role`; booleans become `'true'` /
 * `'false'`; `undefined` and `null` are left out, and so is `tabIndex`.
 * `test/release/releaseValues.test.ts` compares it with the release's.
 *
 * The attribute names are lower case: `roleDescription` gives `aria-roledescription`, not
 * `aria-roleDescription` — the same attribute once the browser sets it (HTML lower-cases attribute
 * names), but a name React reports as an invalid ARIA prop.
 */
export declare function getAriaProps(ariaProps?: AriaProps): Record<string, string>;
