/**
 * The public types of `wpp-file-upload-item` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { FileItemType, FileUploadItemLocales, FileUploadItemVariant, FileUploadResultFormaType } from '../WppFileUpload/types.js';
/** The props of `wpp-file-upload-item`, all optional — published as `JSX.WppFileUploadItem`. */
interface WppFileUploadItemOwnProps {
    /**
     * The item's place in its upload's list, from 0 - what the upload tells apart its files by. Draws nothing.
     */
    currentIndex?: number;
    /**
     * The file: a browser `File`, read here (its progress shown, its `result` written on it in `format`, an image made a thumbnail), or a file already stored (`{ name, url, size, type }`), shown as it is. Its `status` and `progress` show an upload; `sizeError`, `formatError`, `validatorError` or `processingError` an error; `disabled` greys it; `deletable: false` hides its remove button.
     */
    file?: FileItemType;
    /**
     * Not drawn: the name shown is `file.name`.
     */
    fileName?: string;
    /**
     * How a `File` is read into its `result`: `base64` (a data URL), `arrayBuffer` or `binaryString`.
     */
    format?: FileUploadResultFormaType;
    /**
     * Its texts, in English by default: `sizeError` and `formatError` (the messages for those errors), `removeFile(name)` (the remove button's name) and `uploadProgress(name)` (the progress's name).
     */
    locales?: Partial<FileUploadItemLocales>;
    /**
     * Set by its upload while disabled: the remove button does nothing and leaves the Tab order, marked disabled.
     */
    parentDisabled?: boolean;
    /**
     * `default`: one 36 px line (40 px with an image's preview) - the file's icon, name, size, progress and remove button. `chat`: a two-line card with a 40 px thumbnail and the file's type, progress or error under its name, its remove button showing on hover or focus.
     */
    variant?: FileUploadItemVariant;
}
/** Internal props: on the element, never in `JSX.WppFileUploadItem` — for this library's own components to pass. */
interface WppFileUploadItemInternalProps {
    /**
     * Indicates if the file has been uploaded.
     */
    uploaded?: boolean;
}
/**
 * The component's props: its own props (`JSX.WppFileUploadItem`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppFileUploadItemProps extends WppFileUploadItemOwnProps, WppFileUploadItemInternalProps, Omit<WppBaseProps<HTMLWppFileUploadItemElement>, keyof WppFileUploadItemOwnProps | keyof WppFileUploadItemInternalProps> {
}
/** The own props as the element exposes them (`Components.WppFileUploadItem`). */
interface WppFileUploadItemElementProps {
    /**
     * Represent current index in files list
     */
    currentIndex: number;
    /**
     * Current file
     */
    file: FileItemType;
    fileName: string;
    /**
     * Represent what result format datepicker return, it can be base64, arrayBuffer, binaryString, by default it returns base64
     */
    format: FileUploadResultFormaType;
    /**
     * Indicates locales for file upload component
     */
    locales: Partial<FileUploadItemLocales>;
    /**
     * When true, this item inherits the parent uploader’s disabled state. Interactive controls inside the item (e.g., the delete icon) must be non-interactive: - removed from the tab order (tabindex = -1) - marked as aria-disabled="true" - click/keyboard handlers should no-op
     */
    parentDisabled?: boolean;
    /**
     * Indicates if the file has been uploaded.
     */
    uploaded?: boolean;
    /**
     * Visual variant of the item. Use `chat` to render the taller two-line thumbnail card used by chat parts (file name + type/progress/error). Defaults to `default` (the compact single-line chip).
     */
    variant: FileUploadItemVariant;
}
/** The event an `onWpp*` prop of `WppFileUploadItem` receives: its `detail`, dispatched on the element. */
export interface WppFileUploadItemCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppFileUploadItemElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppFileUploadItem` (`docs/api/README.md` §1). */
        interface WppFileUploadItem extends WppFileUploadItemOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppFileUploadItem`); `HTMLWppFileUploadItemElement` extends it. */
        interface WppFileUploadItem extends Readonly<WppFileUploadItemElementProps> {
        }
    }
}
declare global {
    /** What a `WppFileUploadItem` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppFileUploadItemElement extends WppElement<Components.WppFileUploadItem> {
    }
}
export {};
