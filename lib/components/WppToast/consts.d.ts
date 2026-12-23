import type { ToastLocalesType } from './types.js';
/** Every `type`, checked against the prop's type both ways - the story's options, the tests' loop. */
export declare const TOAST_TYPES: readonly ["success", "warning", "information", "error"];
/** Every `variant`, checked against the prop's type both ways. */
export declare const TOAST_VARIANTS: readonly ["default", "chat"];
/**
 * How long the hide animation runs before `wppToastComplete` fires, in ms. The SCSS transitions use the same 0.5 s.
 */
export declare const TOAST_ANIMATION_DURATION = 500;
/** The countdown's step, in ms: `duration` is counted down a second at a time. */
export declare const TOAST_TIMER_INTERVAL = 1000;
/** The toast's texts for screen readers, which `locales` overrides key by key. */
export declare const TOAST_LOCALES_DEFAULTS: ToastLocalesType;
