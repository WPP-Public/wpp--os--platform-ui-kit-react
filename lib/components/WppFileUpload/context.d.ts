import type { FileUploadItemEventDetail } from './types.js';
/**
 * What a `WppFileUpload` gives the `WppFileUploadItem`s it renders: the calls by which they report
 * a removal or a click, and where each registers its remove control, for the upload to focus after a removal.
 */
export interface WppFileUploadContextValue {
    /** Called by an item when its remove control is clicked or pressed. */
    deleteItem(detail: FileUploadItemEventDetail): void;
    /** Called by an item when it is clicked. */
    clickItem(detail: FileUploadItemEventDetail): void;
    /** Each item's remove control, by its index, so the upload can focus the nearest one after a removal. */
    removeControl(index: number, element: HTMLElement | null): void;
}
/** `undefined` outside an upload: an item alone removes and reports nothing. */
export declare const FileUploadContext: import("react").Context<WppFileUploadContextValue | undefined>;
