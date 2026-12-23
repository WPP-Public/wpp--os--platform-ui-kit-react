import { Node } from '@tiptap/core';
import type { TiptapUploadCallbackItem, TiptapUploadTypes } from '../types.js';
/**
 * The upload flow: a file the app uploads shows as a
 * placeholder - its preview, a spinner, its name - until the app's promise gives its address, then
 * becomes the image, video or attachment; or shows the failure. The app does the uploading: the
 * editor asks for it with `wppUploadRequest`, whose `callback` hands the files back.
 */
declare module '@tiptap/core' {
    interface Commands<ReturnType> {
        imageUpload: {
            insertUploadingImage: (id: string, file: File, fileType?: TiptapUploadTypes) => ReturnType;
            resolveUploadingImage: (id: string, url: string) => ReturnType;
            failUploadingImage: (id: string) => ReturnType;
        };
    }
}
/** The placeholder shown while a file uploads, and after its upload failed. */
export declare const UploadingImage: Node<any, any>;
export interface ImageUploadOptions {
    /** Pasted and dropped images above this size are dropped (bytes; 0: no limit). */
    maxFileSize: number;
    /** The image types pasted and dropped images must be. */
    acceptedMimeTypes: string[];
    /** Asks the app to upload `files` (the editor emits `wppUploadRequest`): it calls `callback` with them. */
    onUploadRequest?: (type: TiptapUploadTypes, callback: (items: TiptapUploadCallbackItem[]) => void, files: File[]) => void;
}
export declare const nextUploadId: () => string;
/**
 * Adds the files the app hands back - each a placeholder until its promise settles - to the editor.
 * `fileType` is the toolbar button's (a pasted or dropped file's is read from its type).
 */
export declare function addUploads(editor: import('@tiptap/core').Editor, items: TiptapUploadCallbackItem[], fileType?: TiptapUploadTypes): void;
/** The upload commands, and pasted or dropped images sent to the app to upload. */
export declare const TiptapImageUpload: Node<ImageUploadOptions, any>;
