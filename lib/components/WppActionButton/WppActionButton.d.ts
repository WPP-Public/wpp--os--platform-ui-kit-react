import type { WppActionButtonProps } from './types.js';
/**
 * WppActionButton — a text/icon ghost button.
 *
 * Visuals: transparent background at rest, an absolutely-positioned overlay div carries hover/pressed
 * fills (the variant's background/state/*-hover or *-pressed, per Figma's BG overlay), keeping the text and
 * content above it.
 *
 * Keyboard: Enter/Space each dispatch exactly ONE click on the host, as the build note requires —
 * `preventDefault()` on the native button suppresses its own click, then one click is dispatched on
 * the root. Either both halves or neither, or two clicks fire.
 *
 * Form handling: click handler checks `type` and calls `requestSubmit()` / `reset()` on the target
 * form — the `form` prop (id or element), or the closest ancestor `<form>`.
 *
 * The hover state is driven by JS (pointer enter/leave, `isHovered` state) rather than CSS `:hover`,
 * to avoid a Chromium shadow-DOM glitch where `:hover` stays stuck after the element moves away from
 * the cursor.
 */
export declare const WppActionButton: import("react").ForwardRefExoticComponent<WppActionButtonProps & import("react").RefAttributes<HTMLWppActionButtonElement>>;
