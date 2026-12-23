import type { WppInputTextAreaProps } from './types.js';
/**
 * A multi-line text field with an optional label, message and character counter - `wpp-input-text-area`,
 * drawn from Figma's `Input / Text Area` (247:2180).
 *
 * `value` is the component's own state: it starts from the prop, follows its changes
 * and changes as the user types (`onWppChange` fires with the new value), so the element's `value`
 * and `getValue()` read what is shown.
 */
export declare const WppInputTextArea: import("react").ForwardRefExoticComponent<WppInputTextAreaProps & import("react").RefAttributes<HTMLWppInputTextAreaElement>>;
