import type { WppFileUploadProps } from './types.js';
/**
 * WppFileUpload - a drop zone with a hidden file input over it: a click picks files, a drop adds them.
 * Each file is checked against `acceptConfig`, `size` and `validator`, listed below the zone as a
 * `WppFileUploadItem`, optionally run through `processor` (an upload, a scan), and reported with
 * `wppChange`.
 *
 * Uncontrolled, it keeps its own list; `controlled` makes `value` the list, which the app sets from
 * `wppChange`. Its items tell it of a removal or a click through its context (`context.ts`).
 *
 * API: `./types.ts`
 */
export declare const WppFileUpload: import("react").ForwardRefExoticComponent<WppFileUploadProps & import("react").RefAttributes<HTMLWppFileUploadElement>>;
