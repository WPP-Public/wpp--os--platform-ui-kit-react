import type { WppToastProps } from './types.js';
/**
 * A short message that slides in at the edge of the page and leaves by itself after `duration`
 * (Figma Next: Toast 121773:131 and its parts). The app renders it - in a
 * stack of its own - and removes it on `onWppToastComplete`.
 */
export declare const WppToast: import("react").ForwardRefExoticComponent<WppToastProps & import("react").RefAttributes<HTMLWppToastElement>>;
