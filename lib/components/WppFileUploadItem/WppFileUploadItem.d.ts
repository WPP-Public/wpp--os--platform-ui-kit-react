import type { WppFileUploadItemProps } from './types.js';
/**
 * WppFileUploadItem - one file in an upload list: its type's icon (or a thumbnail, or a spinner while
 * it is read), its name and size, the upload progress, and a button to remove it - or, with
 * `variant="chat"`, a two-line card with a larger thumbnail and the file's type, progress or error
 * under its name.
 *
 * A `File` given as `file` is read in the browser - its `result` written on it in
 * `format`, a thumbnail made of an image - while a file with a `url` is shown as it is. A long name is
 * cut in its middle, keeping its extension in view, and shown whole in a tooltip.
 *
 * Its remove button and a click on it tell the upload holding it (`WppFileUpload`, through its
 * context): no `wppDelete`, `wppClick` or `fileLoaded` event is emitted. Alone, outside an upload,
 * they do nothing.
 *
 * API: `./types.ts`
 */
export declare const WppFileUploadItem: import("react").ForwardRefExoticComponent<WppFileUploadItemProps & import("react").RefAttributes<HTMLWppFileUploadItemElement>>;
