import type { WppRegularButtonProps } from './types.js';
/**
 * WppRegularButton — the standard call-to-action button.
 *
 * Build notes:
 * - Enter/Space on the root dispatch one `click`, exactly as `wpp-action-button` does.
 * - Form handling: `form` as an id or `HTMLFormElement` else the closest `<form>`,
 *   then `requestSubmit()` / `reset()` (`component-conventions` §3, *Native fields*).
 * - A down chevron in the `icon-end` slot rotates while the root has `aria-expanded="true"`:
 *   `WppIconChevron` marks its direction with a `direction-<value>` class. The menu button's own
 *   chevron stays fixed.
 *
 * API: `./types.ts`
 */
export declare const WppRegularButton: import("react").ForwardRefExoticComponent<WppRegularButtonProps & import("react").RefAttributes<HTMLWppRegularButtonElement>>;
