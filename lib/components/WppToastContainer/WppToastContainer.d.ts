import type { WppToastContainerProps } from './types.js';
/**
 * Shows a stack of toasts at the top right of the window, adding, updating and hiding them through
 * its ref (`addToast`, `updateToast`, `hideToast`). Toasts over `maxToastsToDisplay` wait in a queue,
 * and each shows `staggerInterval` after the one before. No Figma design of its own: the toasts are
 * `WppToast`s, stacked at the window's top right.
 */
export declare const WppToastContainer: import("react").ForwardRefExoticComponent<WppToastContainerProps & import("react").RefAttributes<HTMLWppToastContainerElement>>;
