import type { WppColorPickerProps } from './types.js';
/**
 * WppColorPicker - a colour, picked from the theme's palettes or mixed by hand, shown as a swatch and its
 * value. Figma: ColorPickerItem (71774:29891) for the field, ColorPicker (71172:43555) for its dropdown.
 *
 * The field is a button that opens the dropdown, a tippy.js popup with the library's options and plugins
 * (`menuListConfig`): the theme's palettes, the custom picker, or both behind a segmented control
 * (`mode`). The colour picked shows in the field, and `wppChange` fires, when the dropdown closes. The custom picker's controls are `CustomPickerParts.tsx`.
 */
export declare const WppColorPicker: import("react").ForwardRefExoticComponent<WppColorPickerProps & import("react").RefAttributes<HTMLWppColorPickerElement>>;
