/**
 * The public types of `wpp-input-rich-text-view` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { Formats, InputRichTextValue } from '../WppInputRichText/types.js';
/** The props of `wpp-input-rich-text-view`, all optional — published as `JSX.WppInputRichTextView`. */
interface WppInputRichTextViewOwnProps {
    /**
     * How `value` is read: `html` (the default), `markdown`, `text` (one paragraph) or `json` (Tiptap's document; text when it does not parse). A new format reads the value again.
     */
    format?: Formats;
    /**
     * The formats drawn - Tiptap's names (`bold`, `heading`, `bulletList` …) or Quill's (`header`, `list`); what the value holds of any other is dropped. None: every format. Read once, when the view is first shown.
     */
    formats?: string[];
    /**
     * Not read by the view: kept for API compatibility.
     */
    modules?: string;
    /**
     * Not read by the view, which has no form value: kept for API compatibility.
     */
    name?: string;
    /**
     * Not read by the view: kept for API compatibility.
     */
    strict?: boolean;
    /**
     * CSS properties for the element the content is drawn in, as a JSON object (`'{"max-height": "200px", "overflow": "auto"}'`). Not JSON: none.
     */
    styles?: string;
    /**
     * The value shown, read as `format`. A new value replaces what is shown.
     */
    value?: InputRichTextValue;
}
/**
 * The component's props: its own props (`JSX.WppInputRichTextView`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppInputRichTextViewProps extends WppInputRichTextViewOwnProps, Omit<WppBaseProps<HTMLWppInputRichTextViewElement>, keyof WppInputRichTextViewOwnProps> {
}
/** The own props as the element exposes them (`Components.WppInputRichTextView`). */
interface WppInputRichTextViewElementProps {
    /**
     * Format of editor value
     */
    format: Formats;
    /**
     * Whitelist of formats to allow in the editor.
     */
    formats: string[];
    /**
     * Collection of modules to include and respective options.
     */
    modules?: string;
    /**
     * Name of the editor instance
     */
    name?: string;
    /**
     * Use strict comparison for objects.
     */
    strict: boolean;
    /**
     * Inline styles for editor, in a JSON format
     */
    styles?: string;
    /**
     * Editor value
     */
    value: InputRichTextValue;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppInputRichTextView`, in this library's `JSX` namespace (`docs/api/README.md` §1). */
        interface WppInputRichTextView extends WppInputRichTextViewOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppInputRichTextView`); `HTMLWppInputRichTextViewElement` extends it. */
        interface WppInputRichTextView extends Readonly<WppInputRichTextViewElementProps> {
        }
    }
}
declare global {
    /** What a `WppInputRichTextView` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppInputRichTextViewElement extends WppElement<Components.WppInputRichTextView> {
    }
}
export {};
