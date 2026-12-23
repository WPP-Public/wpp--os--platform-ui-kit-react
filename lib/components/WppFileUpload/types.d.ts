/**
 * The public types of `wpp-file-upload` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { BaseFormControlEventDetail, DropdownConfig, MessageTypes } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { LabelConfig } from '../WppLabel/types.js';
export type FileValidatorHandler = (file: FileItemType) => string | null;
/**
 * Lifecycle status of a file, mirroring the vocabulary used by the shared
 * upload pipeline so a backend-driven status can be passed straight through.
 *
 * - `uploading`: the file is being transferred or processed. Renders the loading state.
 * - `done`: processing finished successfully.
 * - `error`: processing failed. The reason should be supplied via `processingError`.
 */
export type FileUploadStatus = 'uploading' | 'done' | 'error';
/**
 * Everything a processor is given besides the file itself.
 */
export interface FileProcessorContext {
    /**
     * Reports determinate progress for this file. Values are clamped to 0-100
     * and rounded to a whole number. Call it as often as you like; only the
     * latest value is rendered.
     */
    onProgress: (progress: number) => void;
    /**
     * Aborted when the file is removed, when `reset()` is called, or when the
     * component is destroyed. Pass it to `fetch` so in-flight work is cancelled.
     */
    signal: AbortSignal;
}
/**
 * What a processor may resolve with.
 *
 * Only these fields are applied to the file. `name`, `size`, `type` and
 * `lastModified` are deliberately excluded: a `File` exposes them as
 * getter-only properties, so assigning them throws at runtime.
 */
export interface FileProcessorResult {
    /**
     * Marks the file as failed and renders this message. Omit it (or resolve
     * nothing at all) to mark the file as successfully processed.
     */
    error?: string;
    /**
     * Location the backend stored the file at. Used to render an image preview.
     */
    url?: string;
    /**
     * Content the backend extracted for this file.
     */
    result?: string | ArrayBuffer | null;
}
/**
 * An asynchronous processing step, typically a call to your backend.
 *
 * Resolve with nothing to mark the file as done, resolve `{ error }` to fail
 * it with a message, or reject to fail it using the error's `helperText`.
 */
export type FileProcessorHandler = (file: FileItemType, context: FileProcessorContext) => Promise<FileProcessorResult | void>;
interface FileMetaData {
    sizeError?: boolean;
    formatError?: boolean;
    validatorError?: string;
    disabled?: boolean;
    deletable?: boolean;
    /**
     * Current processing status of the file. Set this to drive the loading,
     * success and error states from outside the component - for example from a
     * backend upload or validation pipeline.
     */
    status?: FileUploadStatus;
    /**
     * Progress of the current processing step, 0-100. Values are clamped and
     * rounded. When omitted the item falls back to the local read progress, so a
     * file that has not reported anything yet shows 0%.
     */
    progress?: number;
    /**
     * Message describing why processing failed. Rendered when `status` is
     * `error`, alongside the other validation errors.
     */
    processingError?: string;
    /**
     * Stable identifier for the file. Supply one when you already track files by
     * id so the component can keep an item mounted across status changes. When
     * omitted, an identifier is derived from the file's name, size and origin.
     */
    uid?: string;
}
export interface FileBasedItemType extends File, FileMetaData {
    result?: string | ArrayBuffer | null;
}
export type AcceptConfig = Record<string, string[]>;
/**
 * Readable names for wildcard MIME families, keyed by the pattern they describe
 * (e.g. `{ 'image/*': 'image' }`). Used for the dropzone hint, which has no extension to show
 * when an entry is a whole family.
 */
export type AcceptFamilyLabels = Record<string, string>;
export type FileItemType = FileBasedItemType | (FileMetaData & {
    name: string;
    url: string;
    size: number;
    type: string;
    lastModified?: number;
    result?: string | ArrayBuffer | null;
});
export interface FileUploadEventDetail extends BaseFormControlEventDetail<FileItemType[]> {
    hasError: boolean;
    errorFiles: FileItemType[];
    name?: string;
    /**
     * Every file, successful or not, in the order the component renders them.
     *
     * `value` and `errorFiles` are two separate lists, so rebuilding the list by
     * concatenating them pushes errored files to the end. Controlled consumers should
     * assign this back to `value` to keep files where the user put them.
     */
    files: FileItemType[];
}
export interface FileUploadItemEventDetail {
    name: string;
    size: number;
    index: number;
}
/**
 * Emitted when a file starts being processed and when it settles.
 */
export interface FileUploadProcessingEventDetail {
    name: string;
    size: number;
    index: number;
    uid: string;
    /**
     * Only present on the `end` event.
     */
    status?: FileUploadStatus;
    /**
     * Only present when the file settled with an error.
     */
    processingError?: string;
}
export interface FileUploadErrorEventDetails {
    errorFiles: FileItemType[];
    errorMessage: string;
    name?: string;
}
export interface FileUploadLocales {
    label: string;
    text: string;
    info: (accept: string, size: number) => string;
    /**
     * Readable names for wildcard MIME families shown in the hint, keyed by pattern.
     * Optional: overriding one family leaves the rest on their defaults.
     */
    acceptFamilyLabels?: AcceptFamilyLabels;
    /**
     * Hint shown when the configuration accepts any file, where there is no format to name.
     */
    infoAnyFormat?: (size: number) => string;
    sizeError: string;
    formatError: string;
    singleFileLimitError: string;
    multipleFileLimitError: string;
    /**
     * Screen-reader announcement made when a file is added successfully.
     * Defaults to '<fileName> added'.
     */
    fileAdded?: (fileName: string) => string;
    /**
     * Screen-reader announcement made when a file is removed from the list.
     * Defaults to '<fileName> removed'.
     */
    fileRemoved?: (fileName: string) => string;
    /**
     * Accessible name of the per-file delete control.
     * Defaults to 'Remove file <fileName>'.
     */
    removeFile?: (fileName: string) => string;
    /**
     * Accessible name of the progress indicator shown while a file is being processed.
     * Defaults to 'Processing <fileName>'.
     */
    uploadProgress?: (fileName: string) => string;
    /**
     * Announced once when a file finishes processing successfully.
     * Defaults to '<fileName> processed'.
     */
    processingComplete?: (fileName: string) => string;
    /**
     * Announced once when a file fails processing.
     * Defaults to '<fileName> failed: <error>'.
     */
    processingFailed?: (fileName: string, error: string) => string;
}
export type FileUploadItemLocales = Pick<FileUploadLocales, 'sizeError' | 'formatError' | 'removeFile' | 'uploadProgress'>;
/**
 * Locales once `LOCALES_DEFAULTS` has filled in every key the consumer left out. Internal use
 * only - `FileUploadLocales` stays the public shape so a consumer can keep annotating a complete
 * translation object without having to supply the accessibility strings.
 */
export type ResolvedFileUploadLocales = Required<FileUploadLocales>;
export type ResolvedFileUploadItemLocales = Required<FileUploadItemLocales>;
export type FileUploadResultFormaType = 'base64' | 'binaryString' | 'arrayBuffer';
/**
 * Visual variant of a single `wpp-file-upload-item`.
 * - `default`: the compact single-line chip used by the standalone uploader.
 * - `chat`: the taller two-line thumbnail card used by chat parts (file name + type/progress).
 */
export type FileUploadItemVariant = 'default' | 'chat';
/**
 * Human-readable file type category shown as the subtitle of the chat variant.
 */
export type FileTypeLabel = 'Image' | 'Document' | 'Zip' | 'Spreadsheet' | 'Text' | 'Video' | 'Audio' | 'Data' | 'Presentation';
export type FileUploadMessageType = Exclude<MessageTypes, 'information' | 'success' | 'warning' | 'brand'>;
export type FileUploadTabElements = 'wrapper' | 'item';
/** The props of `wpp-file-upload`, all optional — published as `JSX.WppFileUpload`. */
interface WppFileUploadOwnProps {
    /**
     * The file types it takes: each key a type (`'image/png'`, or a family such as `'image/*'`), each value the extensions that type may have (`['.png']`; `[]` for any). A file passes when it matches one entry - its type, and one of the entry's extensions if it lists any; any other is listed with "Wrong format". The picker offers the same, and the hint under the text names them. None, or `{}`: any file.
     */
    acceptConfig?: AcceptConfig;
    /**
     * Makes `value` the list shown: the component reports each change with `wppChange` and shows what the app gives back in `value` (assign `detail.files` to keep errored files in their place). `processor` is ignored while it is set.
     */
    controlled?: boolean;
    /**
     * Fades the whole upload, its files included, to 40% opacity (`--wpp-opacity-40`) over its idle look: no click or drop adds a file, and no file can be removed.
     */
    disabled?: boolean;
    /**
     * How each added file is read into its `result`: a data URL (`base64`, the default), an `ArrayBuffer` or a binary string.
     */
    format?: FileUploadResultFormaType;
    /**
     * A label above the zone (`text`), with an info icon and its tooltip (`icon`, `description`). It names the file input with the zone's text, and reads "(Optional)" unless `required` is set.
     */
    labelConfig?: LabelConfig;
    /**
     * Options of the label's info tooltip (tippy.js: placement, delays...).
     */
    labelTooltipConfig?: DropdownConfig;
    /**
     * The texts it shows and announces, each replacing the English default: the zone's `label` and `text`, the hint (`info`, `infoAnyFormat`, `acceptFamilyLabels`), the errors (`sizeError`, `formatError`, `singleFileLimitError`, `multipleFileLimitError`) and what screen readers hear and are told (`fileAdded`, `fileRemoved`, `removeFile`, `uploadProgress`, `processingComplete`, `processingFailed`).
     */
    locales?: Partial<FileUploadLocales>;
    /**
     * The most files it lists: past it, the zone turns red, the limit's error shows under it and `wppError` fires. `0`, the default: no limit.
     */
    maxFiles?: number;
    /**
     * The length past which `helperText` is cut, shown whole in a tooltip.
     */
    maxHelperTextLength?: number;
    /**
     * A message under the zone, in an inline message of `helperTextType`.
     */
    helperText?: string;
    /**
     * `error`: the zone's stroke turns solid red, and `helperText` shows as an error.
     */
    helperTextType?: FileUploadMessageType;
    /**
     * `true`, the default: any number of files, picked or dropped together. `false`: one; a second turns the zone red with "Only one file is allowed".
     */
    multiple?: boolean;
    /**
     * The file input's `name`, and its `id` - the label's target; also `detail.name` of `wppChange` and `wppError`.
     */
    name?: string;
    /**
     * Fires when focus leaves the upload: the browser's `blur` event.
     */
    onWppBlur?: (event: WppFileUploadCustomEvent<FocusEvent>) => void;
    /**
     * Fires when files are added or removed, or processing settles: `value` the files without errors, `errorFiles` those with, `hasError`, and `files` every file in the order shown.
     */
    onWppChange?: (event: WppFileUploadCustomEvent<FileUploadEventDetail>) => void;
    /**
     * Fires when the files go past the limit (`maxFiles`, or one when `multiple` is off): the files over it and the limit's message.
     */
    onWppError?: (event: WppFileUploadCustomEvent<FileUploadErrorEventDetails>) => void;
    /**
     * Fires when `processor` finishes a file, its `status` `done` or `error` (with `processingError`).
     */
    onWppFileProcessingEnd?: (event: WppFileUploadCustomEvent<FileUploadProcessingEventDetail>) => void;
    /**
     * Fires when `processor` starts on a file.
     */
    onWppFileProcessingStart?: (event: WppFileUploadCustomEvent<FileUploadProcessingEventDetail>) => void;
    /**
     * Fires when a listed file is clicked (not its remove button), unless the file is `disabled`.
     */
    onWppFileUploadItemClick?: (event: WppFileUploadCustomEvent<FileUploadItemEventDetail>) => void;
    /**
     * Fires when a listed file is removed with its remove button, after `wppChange`.
     */
    onWppFileUploadItemDelete?: (event: WppFileUploadCustomEvent<FileUploadItemEventDetail>) => void;
    /**
     * Fires when focus enters the upload: the browser's `focus` event.
     */
    onWppFocus?: (event: WppFileUploadCustomEvent<FocusEvent>) => void;
    /**
     * Work run on each new file - an upload, a scan: the file shows a spinner and its progress (`context.onProgress(0-100)`) until it resolves (done) or rejects or resolves `{ error }` (listed with the error). Several run in turn and stop at the first failure; `context.signal` aborts when the file is removed. Ignored with `controlled`.
     */
    processor?: FileProcessorHandler | FileProcessorHandler[];
    /**
     * Drops "(Optional)" from the label. Not a form constraint: nothing stops a form without a file.
     */
    required?: boolean;
    /**
     * Lists only the last added files' errors, dropping the earlier ones; by default every error stays listed.
     */
    showOnlyNewErrors?: boolean;
    /**
     * The largest file it takes, in MB (default `50`); a larger one is listed with "File exceeds size limit". The hint names it.
     */
    size?: number;
    /**
     * Options of the tooltip showing a cut `helperText` whole (tippy.js).
     */
    tooltipConfig?: DropdownConfig;
    /**
     * Your own check, run on each added file: return an error message to list the file with it, or `null` to accept it.
     */
    validator?: FileValidatorHandler;
    /**
     * The files listed. Uncontrolled, the list it starts with; with `controlled`, the list it shows, which the app sets from `wppChange`.
     */
    value?: FileItemType[];
}
/**
 * The component's props: its own props (`JSX.WppFileUpload`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppFileUploadProps extends WppFileUploadOwnProps, Omit<WppBaseProps<HTMLWppFileUploadElement>, keyof WppFileUploadOwnProps> {
}
/** The own props as the element exposes them (`Components.WppFileUpload`). */
interface WppFileUploadElementProps {
    /**
     * Configuration for accepted file formats: an object whose key is a MIME type and whose value is an array of file extensions.  Example: {   'image/png': ['.png'],   'text/html': ['.htm', '.html'] }  A key may also be a wildcard family such as `image/*`, which accepts the whole family the way the native `accept` attribute does: {   'image/*': [] }  Entries are combined as a union - a file only has to satisfy one of them. A single entry is an intersection: when it lists extensions, a file must match the entry's type AND carry one of those extensions. An entry with an empty array puts no extension restriction on the type, so it matches on the MIME type alone.  Matching ignores casing. A file the browser reports with no type is typed from its extension where possible, and otherwise matched against the extensions the configuration lists.  To allow all file types, pass an empty object (`{}`) or leave the property undefined.
     */
    acceptConfig: AcceptConfig;
    /**
     * If `true`, the file upload works as controlled component.
     */
    controlled: boolean;
    /**
     * If `true`, the component is disabled
     */
    disabled: boolean;
    /**
     * Represent what result format datepicker return, it can be base64, arrayBuffer, binaryString, by default it returns base64
     */
    format: FileUploadResultFormaType;
    /**
     * Indicates label config
     */
    labelConfig?: LabelConfig;
    /**
     * Defines the dropdown configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    labelTooltipConfig: DropdownConfig;
    /**
     * Indicates locales for file upload component
     */
    locales: Partial<FileUploadLocales>;
    /**
     * Maximum accepted number of files The default value is 0 which means there is no limitation to how many files are accepted.
     */
    maxFiles: number;
    /**
     * Indicates file upload message maximum length
     */
    maxHelperTextLength?: number;
    /**
     * Indicates file upload message
     */
    helperText?: string;
    /**
     * Indicates file upload message type
     */
    helperTextType?: FileUploadMessageType;
    /**
     * If `true`, the component can take multiple files
     */
    multiple: boolean;
    /**
     * Defines the input name.
     */
    name?: string;
    /**
     * Asynchronous processing applied to each newly added file - typically a call to your backend to upload, scan or validate it.  While a processor runs the file is shown in the loading state. Resolve with nothing to mark the file done, resolve `{ error }` to fail it with a message, or reject to fail it using the error's `helperText`. Report progress with `context.onProgress(0-100)` and honour `context.signal` so work is cancelled when the file is removed.  Pass an array to run several steps in sequence over the same file. They share one abort signal and stop at the first one that fails.  Ignored when `controlled` is `true` - a controlled consumer already owns the file state and should drive `status`, `progress` and `processingError` through `value` instead.
     */
    processor?: FileProcessorHandler | FileProcessorHandler[];
    /**
     * If the input is required.
     */
    required: boolean;
    /**
     * If `true`, the new errors (from a new unsuccessful upload) will replace the already existing ones in the list By default, the new errors will be added to the error list
     */
    showOnlyNewErrors: boolean;
    /**
     * The max size of file that user can download, by default it`s 50 MB
     */
    size: number;
    /**
     * Defines the dropdown configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    tooltipConfig: DropdownConfig;
    /**
     * Defines custom validation function. It must return null if there's no errors, and string in case of any error
     */
    validator: FileValidatorHandler;
    /**
     * Defines the files list
     */
    value: FileItemType[];
}
/** The component's ref methods. */
interface WppFileUploadMethods {
    /**
     * Method to reset FileUpload. Should be called only when the component is uncontrolled.
     */
    reset(): Promise<void>;
}
/** The event an `onWpp*` prop of `WppFileUpload` receives: its `detail`, dispatched on the element. */
export interface WppFileUploadCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppFileUploadElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppFileUpload` (`JSX.WppFileUpload`, `docs/api/README.md` §1). */
        interface WppFileUpload extends WppFileUploadOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppFileUpload`); `HTMLWppFileUploadElement` extends it. */
        interface WppFileUpload extends Readonly<WppFileUploadElementProps>, WppFileUploadMethods {
        }
    }
}
declare global {
    /** What a `WppFileUpload` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppFileUploadElement extends WppElement<Components.WppFileUpload> {
    }
}
export {};
