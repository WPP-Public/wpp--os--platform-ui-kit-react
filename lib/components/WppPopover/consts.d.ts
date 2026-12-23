import type { AriaProps } from '../../types/index.js';
import type { PopoverLocalesInterface } from './types.js';
/** The default texts, under the app's `locales`. */
export declare const DEFAULT_POPOVER_LOCALES: PopoverLocalesInterface;
/** The default `ariaProps`: a dialog, named after the component. */
export declare const DEFAULT_POPOVER_ARIA_PROPS: AriaProps;
/** The search field's name when `searchName` is empty. */
export declare const DEFAULT_SEARCH_NAME = "wpp-popover-search";
/** Native elements that take focus and keys themselves. */
export declare const NATIVE_INTERACTIVE_SELECTOR = "button, a[href], input, select, textarea, summary";
/** What can be the trigger control itself, rather than a wrapper around it. */
export declare const TRIGGER_CONTROL_SELECTOR = "button, a[href], input, select, textarea, summary, [tabindex]:not([tabindex=\"-1\"])";
/**
 * Text fields, which ARIA gives no popup state: `aria-expanded` is not allowed on a textbox, a
 * searchbox or a spinbutton, only on a combobox (WCAG 2.1 SC 4.1.2).
 */
export declare const TEXT_FIELD_SELECTOR: string;
/** Popup roles `aria-haspopup` can announce on the trigger. */
export declare const ARIA_HASPOPUP_ROLES: string[];
