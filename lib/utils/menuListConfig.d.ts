import type { Instance } from 'tippy.js';
import type { ListConfigTypes } from '../types/index.js';
/**
 * Creates a popup on `anchor` with the shared options, plugins and defaults.
 * `triggerElementWidth` makes the popup as wide as its anchor;
 * `popperOptions` are merged over the defaults (`strategy: 'absolute'`), their modifiers after its own.
 */
export declare const menuListConfig: ({ anchor, popperOptions, triggerElementWidth, ...tippyProps }: ListConfigTypes & {
    portalInside?: boolean | string;
}) => Instance;
