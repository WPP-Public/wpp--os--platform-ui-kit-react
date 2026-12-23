/** Replaces each `{name}` in a locale text with its value. */
export declare const fillTemplate: (template: string, values: Record<string, string | number>) => string;
/** A URL's file name: its last path segment, decoded, without the query or hash. */
export declare const fileNameFromUrl: (url: string) => string;
/** A file name's extension, lower case, without the dot (`''` without one). */
export declare const fileExtension: (fileName: string) => string;
/** A `size` value as CSS: a number is px, a string is used as written (a percentage). */
export declare const toCssLength: (value: number | string) => string;
