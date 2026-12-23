import type { WppMenuGroupProps } from './types.js';
/**
 * WppMenuGroup - a titled, optionally divided group of items inside a menu or list.
 *
 * An optional header (`WppTypography`, `2xs-strong`), the default slot, then an
 * optional `WppDivider`. The root is a `group` named by the header; a divider-only group (no header)
 * is `presentation`, so its items read as part of the surrounding list.
 *
 * Figma has no menu group of its own (`docs/figma-components.json`): it is drawn with [DS] Components 5.0's
 * DropdownMenu parts (122726:6403) - the header its .DropdownMenu-Title (121617:12697), body/2xs/base
 * foreground/secondary in a 32 px row, the divider its .DropdownMenu-Divider (121617:12699) - spaced as the
 * menu's items slot spaces them (`WppMenuGroup.module.scss`).
 *
 * API: `./types.ts`.
 */
export declare const WppMenuGroup: import("react").ForwardRefExoticComponent<WppMenuGroupProps & import("react").RefAttributes<HTMLWppMenuGroupElement>>;
