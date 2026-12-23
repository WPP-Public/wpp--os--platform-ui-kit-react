/**
 * The public types of `wpp-color-picker` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { DropdownConfig, Theme } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export type ColorPickerType = 'rgba' | 'hex';
export type ColorPickerMode = 'custom' | 'theme' | 'theme and custom';
export interface SaturationChangeDetail {
    saturation: number;
    saturationValue: number;
}
export interface ThemeSection {
    keys: string[];
    title: string;
}
export interface ColorSection {
    title: string;
    colors: ColorSwatch[][];
}
/** A theme swatch. 2.0 swatches are named after their token (`foreground/primary`), as the same value can repeat. */
export interface ColorSwatch extends HexValueWithOpacity {
    name?: string;
}
export interface HexValueWithOpacity {
    hexValue: string;
    opacity: string;
}
export type ChangeColorEventDetails = HexValueWithOpacity | string;
export interface ColorPickerLocales {
    /** Accessible name of the field that opens the picker, including the current value. */
    pickerLabel: (value: string) => string;
    /** Accessible name of the picker popup. */
    dialogLabel: string;
    /** Text of the segmented control that switches to the theme colors. */
    themeTab: string;
    /** Text of the segmented control that switches to the custom picker. */
    customTab: string;
    /** Accessible name of the saturation and brightness area. */
    saturationLabel: string;
    /** Value text of the saturation and brightness area, announced as it changes. */
    saturationValueText: (saturation: number, brightness: number) => string;
    /** Accessible name of the hue slider. */
    hueLabel: string;
    /** Accessible name of the opacity slider and of the opacity field. */
    opacityLabel: string;
    /** Accessible name of the color format select. */
    formatLabel: string;
    /** Option text for the hex format. */
    hexFormat: string;
    /** Option text for the RGB format. */
    rgbFormat: string;
    /** Accessible name of the hex value field. */
    hexLabel: string;
    /** Accessible name of the red channel field. */
    redLabel: string;
    /** Accessible name of the green channel field. */
    greenLabel: string;
    /** Accessible name of the blue channel field. */
    blueLabel: string;
    /** Title of the saved colors list. */
    savedColorsTitle: string;
    /** Accessible name of the button that saves the current color. */
    saveColorLabel: string;
    /** Text of the menu item that removes a saved color. */
    removeColorLabel: string;
    /** Accessible name of a theme or saved color swatch; `name` is the token of a 2.0 theme swatch. */
    colorLabel: (hexValue: string, opacity: string, name?: string) => string;
}
/** The props of `wpp-color-picker`, all optional — published as `JSX.WppColorPicker`. */
interface WppColorPickerOwnProps {
    /**
     * Disables the field: no hover or press, the whole field - swatch, value and opacity - at 40 % opacity
     * (`--wpp-opacity-40`) in its usual colours; it cannot be focused or opened.
     */
    disabled?: boolean;
    /**
     * The field's and the dropdown's texts and its controls' names, in the app's language; each one left
     * out stays English: the field's name `pickerLabel(value)` ("Color, #002773, 100%"), the dropdown's
     * `dialogLabel`, and the names of its tabs, sliders, fields and swatches.
     */
    locales?: Partial<ColorPickerLocales>;
    /**
     * Options for the dropdown's tippy.js popup, merged over its own (opened by a click, below the field, 4 px under it).
     * Its `onShow` and `onHide` are called too.
     */
    dropdownConfig?: DropdownConfig;
    /**
     * With `type` `'hex'`: the opacity shown after the hex value, and the swatch's. Closing the dropdown sets it to the opacity picked.
     */
    hexOpacity?: string;
    /**
     * The colour shown on load: a hex (`'#0014CC'`) with `type` `'hex'`, an `rgba(...)` with `'rgba'`. One in the other format, or none, shows `#D9D9D9`.
     */
    initialColor?: string;
    /**
     * What the dropdown offers. `'theme'`: the theme's palettes. `'custom'`: the saturation area, hue and opacity bars,
     * the value inputs and the saved colours. `'theme and custom'`: both, behind a Theme / Custom segmented control.
     */
    mode?: ColorPickerMode;
    /**
     * Fires when focus leaves the field and its dropdown.
     */
    onWppBlur?: (event: WppColorPickerCustomEvent<void>) => void;
    /**
     * Fires when the dropdown closes, with the colour picked: `{ hexValue, opacity }` with `type` `'hex'`, an `rgba(...)` string with `'rgba'`.
     */
    onWppChange?: (event: WppColorPickerCustomEvent<ChangeColorEventDetails>) => void;
    /**
     * Fires when the field takes focus; its detail is the browser's `FocusEvent`.
     */
    onWppFocus?: (event: WppColorPickerCustomEvent<FocusEvent>) => void;
    /**
     * Fires when "Remove color" is chosen from a saved colour's menu (a right-click, or the context-menu key), with that colour.
     * The app removes it from `savedColors`.
     */
    onWppRemoveSavedColor?: (event: WppColorPickerCustomEvent<string>) => void;
    /**
     * Fires when the plus after the saved colours is pressed, with the colour picked as `rgba(...)`. The app adds it to `savedColors`.
     */
    onWppSaveColor?: (event: WppColorPickerCustomEvent<string>) => void;
    /**
     * The saved colours, hex or `rgba(...)`, as 26 px swatches under the custom picker; a click picks one. The plus that saves
     * another shows while there are fewer than 33.
     */
    savedColors?: string[];
    /**
     * The theme to take the palettes from, when it differs from the one on the page, which is read from its `--wpp-*`
     * variables otherwise (a token its `light` entry lacks is read from the page too). The palettes are Foreground,
     * Background, Border, Dataviz categorical and Dataviz sequential, each swatch named after its token
     * (`foreground/primary`).
     */
    themeColors?: Theme;
    /**
     * The format the field shows and `wppChange` gives: `'hex'`, the hex value and `hexOpacity` after it (`#0014CC 100%`),
     * or `'rgba'`, `rgba(0, 20, 204, 1)`.
     */
    type?: ColorPickerType;
}
/**
 * The component's props: its own props (`JSX.WppColorPicker`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppColorPickerProps extends WppColorPickerOwnProps, Omit<WppBaseProps<HTMLWppColorPickerElement>, keyof WppColorPickerOwnProps> {
}
/** The own props as the element exposes them (`Components.WppColorPicker`). */
interface WppColorPickerElementProps {
    /**
     * If the color-picker is disabled.
     */
    disabled: boolean;
    /**
     * Defines the dropdown configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    dropdownConfig: DropdownConfig;
    /**
     * The opacity value for colors that are in 'hex' format. This property will not work for color values that are in 'rgba' format, as the opacity is already present in that format.
     */
    hexOpacity: string;
    /**
     * Used to display the initial color of the color-picker component. The color format must respect the type of the component!
     */
    initialColor?: string;
    /**
     * Localised accessible names and texts of the picker.
     */
    locales: Partial<ColorPickerLocales>;
    /**
     * The mode of the color-picker. The default value is "theme", meaning that the color-picker will display all the colors from the app's theme. When mode is "custom", the user will have the Saturation picker, Hue slider and Opacity slider and can pick any color. Finally, if mode = "theme and custom", both "theme" and "custom" modes are enabled.
     */
    mode: ColorPickerMode;
    /**
     * This property represents a list of the saved colors which are going to be displayed under the custom color-picker in the dropdown. This only works for the following modes: "custom" and "theme and custom". The color values must be valid "hex" or "rgba" values.
     */
    savedColors: string[];
    /**
     * This property represents an object that contains the theme of the application. By default, the color-picker tries to take the default theme data from its environment. However, if the theme contains additional configuration from the default one, like custom color palettes, you need to pass it as a property here. Note: For OS-based application, this data is available in the "osContext" object.
     */
    themeColors?: Theme;
    /**
     * The type of the color-picker. The default value is 'hex', meaning that the colors will be represented in 'hex' format (E.g: "#0014CC"). The other option is 'rgba' (E.g: "rgba(0, 20, 204, 1)").
     */
    type: ColorPickerType;
}
/** The event an `onWpp*` prop of `WppColorPicker` receives: its `detail`, dispatched on the element. */
export interface WppColorPickerCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppColorPickerElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppColorPicker` (`JSX.WppColorPicker`, `docs/api/README.md` §1). */
        interface WppColorPicker extends WppColorPickerOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppColorPicker`); `HTMLWppColorPickerElement` extends it. */
        interface WppColorPicker extends Readonly<WppColorPickerElementProps> {
        }
    }
}
declare global {
    /** What a `WppColorPicker` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppColorPickerElement extends WppElement<Components.WppColorPicker> {
    }
}
export {};
