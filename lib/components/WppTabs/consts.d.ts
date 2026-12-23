import type { TabsLocaleInterface } from './types.js';
/** Every `size`, checked against the prop's type both ways - the story's options, the tests' loop. */
export declare const TABS_SIZES: readonly ["md", "sm"];
/** The default accessible text, which `locales` overrides. */
export declare const TABS_LOCALES_DEFAULTS: TabsLocaleInterface;
/**
 * The space between two tabs: Figma's `Tabs` frame spaces its tab items 20 px apart (itemSpacing,
 * 17347:24701 and 17347:24934). The bar's offset adds it after each
 * tab before the selected one; the SCSS draws it as the row's gap.
 */
export declare const TAB_GAP = 20;
