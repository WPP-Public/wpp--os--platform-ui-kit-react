import type { WppInputRichTextCommonStylesProps } from './types.js';
/**
 * `wpp-richtext-common-styles`: the styles for the value's HTML (`.ql-editor`, `.ql-size-*`,
 * `.ql-syntax`) are mixins (the `_common-styles` partial) each rich-text component includes under its
 * own root, so nothing is global and this element adds nothing to the page: it is an empty inline
 * element.
 */
export declare const WppInputRichTextCommonStyles: import("react").ForwardRefExoticComponent<WppInputRichTextCommonStylesProps & import("react").RefAttributes<HTMLWppInputRichTextCommonStylesElement>>;
