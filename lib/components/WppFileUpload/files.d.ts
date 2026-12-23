import type { AcceptConfig, AcceptFamilyLabels, FileItemType } from './types.js';
/**
 * Helpers for files: sizes, names, the accept
 * configuration's matching and its hint, and a file's identity in the list.
 */
/** Megabytes to bytes (1 MB = 1024 * 1024 bytes). */
export declare const convertMBToBytes: (size: number) => number;
/** The extension with its dot (`report.pdf` -> `.pdf`). */
export declare const getExtension: (fileName?: string) => string;
/** The name before its first dot. */
export declare const getBaseName: (fileName?: string) => string;
/** The type a file's extension implies, or `''` when the extension is unknown. */
export declare const inferTypeFromName: (fileName?: string) => string;
/**
 * The native `accept` attribute's tokens, one entry at a time: an entry's extensions when it lists
 * any - the narrower filter, so the picker agrees with the validation - else its own type, the only
 * way a wildcard family reaches the picker.
 */
export declare const getAcceptTokens: (acceptConfig: AcceptConfig) => string[];
/**
 * The hint's version of the accept tokens: a wildcard family by its readable name, looked up per key
 * so an app overriding one family keeps the defaults of the rest.
 */
export declare const getAcceptLabels: (acceptConfig: AcceptConfig, familyLabels?: AcceptFamilyLabels, defaultFamilyLabels?: AcceptFamilyLabels) => string[];
/**
 * Whether the configuration restricts nothing: none or empty, or a match-all entry with no
 * extensions (one that lists extensions still narrows).
 */
export declare const acceptsAnyFile: (acceptConfig: AcceptConfig | undefined) => boolean;
/**
 * Whether a file satisfies the configuration. Entries are a union; one entry is an intersection - its
 * type AND, when it lists any, one of its extensions. A file the browser gave no type is typed from
 * its extension and, failing that, matched against every listed extension - never a file the
 * browser did type (a typed `image/jpeg` named `report.pdf` stays rejected).
 */
export declare const isFileAccepted: (file: Pick<FileItemType, "name" | "type">, acceptConfig: AcceptConfig) => boolean;
/** A copy of the file under another name. */
export declare const renameFile: (file: File, newFileName: string) => File;
/** A copy of the file with other properties (a `File`'s are read-only). */
export declare const modifyPropertiesOnFile: (file: File, properties: FilePropertyBag) => File;
/**
 * A file's identity in the list: the app's `uid`, else its name, size and date - never its place in
 * the list (an item would remount when the list reorders) nor its `url` (a processor may set it).
 */
export declare const getFileKey: (file: FileItemType) => string;
/** A progress value clamped to 0-100 and rounded. */
export declare const normaliseProgress: (progress: number) => number;
