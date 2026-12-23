import type { ComponentType } from 'react';
import type { WppIconProps } from '../icons/index.js';
import type { FileTypeLabel, ResolvedFileUploadItemLocales } from '../WppFileUpload/types.js';
/** Every `variant`, checked against its type both ways - the story's options, the tests' loop. */
export declare const FILE_UPLOAD_ITEM_VARIANTS: readonly ["default", "chat"];
/** Every `format`, as above. */
export declare const FILE_UPLOAD_RESULT_FORMATS: readonly ["base64", "binaryString", "arrayBuffer"];
/** The item's default texts (the `WppFileUpload` keys an item reads), its `locales` over them. */
export declare const FILE_UPLOAD_ITEM_LOCALES: ResolvedFileUploadItemLocales;
/** The kind of file an extension names, its icon and chat label chosen from it. */
export type FileKind = 'text' | 'zip' | 'image' | 'video' | 'audio' | 'data' | 'presentation' | 'spreadsheet' | 'other';
/** A file name's kind, by its extension, case-insensitive (`photo.PNG` is an image, for its icon and label alike). */
export declare function fileKindOf(name?: string): FileKind;
/**
 * The icon each kind of file shows: this item's and `WppChatQuote`'s fallback thumbnail.
 */
export declare const FILE_KIND_ICONS: Record<FileKind, ComponentType<WppIconProps<HTMLElement> & {
    className?: string;
}>>;
/** The chat variant's subtitle for each kind. */
export declare const FILE_TYPE_LABELS: Record<FileKind, FileTypeLabel>;
