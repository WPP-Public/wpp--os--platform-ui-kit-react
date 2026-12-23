/**
 * The public types of `wpp-input-rich-text` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { DropdownConfig, InputMessageTypes } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { ValuesOf } from '../../types/utils.js';
import type { LabelConfig } from '../WppLabel/types.js';
import type { debugLevels, formats, tiptapFormats, tiptapSources, tiptapUploadTypes } from './consts.js';
import type { Editor } from '@tiptap/core';
/** Editor instance type exposed via wppInit event */
export type TiptapEditorInstance = Editor;
/** Selection range exposed by richtext selection events. */
export interface TiptapRange {
    /** Absolute start position in the document */
    from: number;
    /** Absolute end position in the document */
    to: number;
}
/**
 * Change event detail — matches existing wppChange shape.
 * The `editor` field exposes the active Tiptap editor instance.
 */
export interface TiptapChangeEventDetail {
    editor: TiptapEditorInstance;
    value: TiptapRichtextValue;
    source: TiptapSources;
    name?: string;
    plainText?: string;
}
/** Selection change event detail */
export interface TiptapSelectionChangeEventDetail {
    editor: TiptapEditorInstance;
    range: TiptapRange;
    oldRange: TiptapRange | null;
    source: TiptapSources;
}
/** Upload request event detail — same shape as current API */
export interface TiptapUploadRequestEventDetail {
    type: TiptapUploadTypes;
    callback: (items: TiptapUploadCallbackItem[]) => void;
    /**
     * The validated files that triggered the upload request, surfaced for
     * consumers that want to inspect the originating user action (e.g. for
     * analytics or progressive UI feedback). Optional for backward
     * compatibility — pre-existing handlers that only relied on `callback`
     * continue to work unchanged.
     */
    files?: File[];
}
export interface TiptapUploadCallbackItem {
    file: File;
    promise: Promise<string>;
}
export type TiptapRichtextValue = string;
export type TiptapUploadTypes = (typeof tiptapUploadTypes)[number];
export type TiptapFormats = ValuesOf<typeof tiptapFormats>;
export type TiptapSources = ValuesOf<typeof tiptapSources>;
export interface TiptapRichtextLocales {
    charactersEntered: string;
    /** Accessible name for the formatting toolbar (`role="toolbar"`, WCAG 4.1.2). */
    toolbarLabel: string;
    /** Accessible name for the font-size picker trigger button. */
    fontSizeLabel: string;
    /** Accessible name for the URL field in the link tooltip. */
    linkUrlLabel: string;
    /** Accessible name for the editable region when no `labelConfig`/`placeholder` is set. */
    editorLabel: string;
    /** Accessible names for each toolbar action button, keyed by action name. */
    toolbarActions: Record<string, string>;
    /** The link box's text before its address field. Default `'Enter link:'`. */
    linkEnterLabel?: string;
    /** The link box's text before the link it shows. Default `'Visit URL:'`. */
    linkVisitLabel?: string;
    /** The link box's buttons. Defaults `'Save'`, `'Edit'`, `'Delete'`. */
    linkSave?: string;
    linkEdit?: string;
    linkDelete?: string;
    /** The image controls' buttons. Defaults `'Align left'`, `'Center'`, `'Align right'`, `'Delete image'`. */
    imageAlignLeft?: string;
    imageAlignCenter?: string;
    imageAlignRight?: string;
    imageDelete?: string;
    /** A task item's checkbox's accessible name, `{text}` the item's text. Default `'Task: {text}'`. */
    taskItemLabel?: string;
    /** Announced once the count reaches `warningThreshold`, `{entered}` and `{limit}` replaced. Default `'{entered} of {limit} characters'`. */
    characterLimitWarning?: string;
    /** Announced once the count passes `characterLimit`. Default `'{entered} of {limit} characters, over the limit'`. */
    characterLimitError?: string;
}
export type InputRichTextValue = TiptapRichtextValue;
export type DebugLevels = ValuesOf<typeof debugLevels>;
export type Formats = ValuesOf<typeof formats>;
export type Sources = TiptapSources;
export type InputRichTextLocales = TiptapRichtextLocales;
export type InputRichTextUploadTypes = TiptapUploadTypes;
export type InputRichTextUploadCallbackItem = TiptapUploadCallbackItem;
/** The props of `wpp-input-rich-text`, all optional — published as `JSX.WppInputRichText`. */
interface WppInputRichTextOwnProps {
    /**
     * Draws the field as focused (its Active border). It follows focus: set when focus comes into the editor, cleared when it leaves.
     */
    active?: boolean;
    /**
     * Puts the caret at the end of the text once the editor is shown.
     */
    autoFocus?: boolean;
    /**
     * Not read: kept so apps that pass it still compile.
     */
    bounds?: HTMLElement | string;
    /**
     * Shows a counter, `Characters: <entered>/<limit>`, under the field, turning warning-coloured from `warningThreshold` and danger-coloured past the limit, and announcing each to screen readers. Typing is never stopped at the limit.
     */
    characterLimit?: number;
    /**
     * How much the editor logs to the console: `error`, `warn` (the default), `log` or `info`.
     */
    debug?: DebugLevels;
    /**
     * Makes the text read-only and every toolbar button unavailable, drawn in Figma's Disabled state.
     */
    disabled?: boolean;
    /**
     * How `value` is read and written: `html` (the default), `markdown`, `text` or `json` (Tiptap's document).
     */
    format?: Formats;
    /**
     * The formats the editor allows - Tiptap's names (`bold`, `heading`, `bulletList` …) or Quill's (`header`, `list`); what a value or a paste holds of any other is dropped. None: every format. Read once, when the editor is first shown.
     */
    formats?: string[];
    /**
     * The label above the field (`text`, its info icon, its tooltip), which also names the text area for screen readers.
     */
    labelConfig?: LabelConfig;
    /**
     * The label's info-icon tooltip's options (tippy.js).
     */
    labelTooltipConfig?: DropdownConfig;
    /**
     * Texts to translate: `charactersEntered` (the counter's `Characters`), and this library's additions - the toolbar's, its buttons', the link box's, the image controls' and the counter's announcements (`InputRichTextLocales`).
     */
    locales?: Partial<InputRichTextLocales>;
    /**
     * A `helperText` longer than this is cut, its whole text in a tooltip.
     */
    maxHelperTextLength?: number;
    /**
     * A message under the field, as `WppInlineMessage` draws it in its `helperTextType`.
     */
    helperText?: string;
    /**
     * `warning` or `error`: the message's look, and the field's border (`--wpp-color-border-warning`, `--wpp-color-border-negative`). `error` also marks the text area invalid for screen readers.
     */
    helperTextType?: InputMessageTypes;
    /**
     * The toolbar, as JSON: `toolbar.container` lists its groups in order (each an alias - `size`, `fontStyle`, `textBlocks`, `lists`, `align`, `embed`, `undo` - or an action), and `toolbar.aliases` redefines a group (`{"embed": ["link", "image", "video", "attachment"]}`).
     */
    modules?: string;
    /**
     * The field's name in a form: its value is submitted under it, with the form.
     */
    name?: string;
    /**
     * Emitted when editor looses focus
     */
    onWppBlur?: (event: WppInputRichTextCustomEvent<FocusEvent>) => void;
    /**
     * Emitted when editor has content changes
     */
    onWppChange?: (event: WppInputRichTextCustomEvent<TiptapChangeEventDetail>) => void;
    /**
     * Emitted when editor receives focus
     */
    onWppFocus?: (event: WppInputRichTextCustomEvent<FocusEvent>) => void;
    /**
     * Editor init event. Emits the Tiptap Editor instance (previously emitted Quill instance).
     */
    onWppInit?: (event: WppInputRichTextCustomEvent<Editor>) => void;
    /**
     * Emitted when editor has selection changes
     */
    onWppSelectionChange?: (event: WppInputRichTextCustomEvent<TiptapSelectionChangeEventDetail>) => void;
    /**
     * Emitted when user requests uploading of files
     */
    onWppUploadRequest?: (event: WppInputRichTextCustomEvent<TiptapUploadRequestEventDetail>) => void;
    /**
     * The text shown while the editor is empty. A new placeholder shows at once.
     */
    placeholder?: string;
    /**
     * Marks the field required for screen readers. Without it, the label shows "(Optional)".
     */
    required?: boolean;
    /**
     * Not read: kept so apps that pass it still compile.
     */
    scrollingContainer?: HTMLElement | string;
    /**
     * Not read: kept so apps that pass it still compile.
     */
    strict?: boolean;
    /**
     * CSS properties for the element the text is edited in, as a JSON object (`'{"max-height": "300px"}'`).
     */
    styles?: string;
    /**
     * The cut `helperText`'s tooltip's options (tippy.js).
     */
    tooltipConfig?: DropdownConfig;
    /**
     * The text, read and written as `format`. A new value replaces the text unless it is what the editor already holds, so passing back the value from `wppChange` keeps the caret where it is.
     */
    value?: InputRichTextValue;
    /**
     * The number of characters from which the counter turns warning-coloured, up to `characterLimit`.
     */
    warningThreshold?: number;
}
/**
 * The component's props: its own props (`JSX.WppInputRichText`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppInputRichTextProps extends WppInputRichTextOwnProps, Omit<WppBaseProps<HTMLWppInputRichTextElement>, keyof WppInputRichTextOwnProps> {
}
/** The own props as the element exposes them (`Components.WppInputRichText`). */
interface WppInputRichTextElementProps {
    /**
     * If the component is active.
     */
    active: boolean;
    /**
     * If `true`, should be focused on page load
     */
    autoFocus: boolean;
    /**
     * DOM Element or a CSS selector for a DOM Element, within which the editor's ui elements (i.e. tooltips, etc.) should be confined. Currently, it only considers left and right boundaries.
     */
    bounds: HTMLElement | string;
    /**
     * Defines the character limit.
     */
    characterLimit?: number;
    /**
     * Debug level: `error`, `warn`, `log`, or `info`. Controls verbosity of the component's internal console output (errors, warnings, init / state logs). Defaults to `warn` to match the previous Quill-based behaviour. Setting a higher level (e.g. `info`) is useful while diagnosing integration issues.
     */
    debug: DebugLevels;
    /**
     * If the component is disabled.
     */
    disabled: boolean;
    /**
     * Format of editor value Supported formats: `html`, `markdown`, `text`, `json`
     */
    format: Formats;
    /**
     * Whitelist of formats to allow in the editor. See Tiptap extensions documentation for available formats.
     */
    formats: string[];
    /**
     * Indicates label config
     */
    labelConfig?: LabelConfig;
    /**
     * Defines the dropdown configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    labelTooltipConfig: DropdownConfig;
    /**
     * Indicates locales for the component
     */
    locales: Partial<InputRichTextLocales>;
    /**
     * Defines a maximum length threshold warning/error messages. Once a message exceeds `maxHelperTextLength`, it will be truncated, with the full message shown in a tooltip.
     */
    maxHelperTextLength?: number;
    /**
     * Defines the component message.
     */
    helperText?: string;
    /**
     * Defines the component message type.
     */
    helperTextType?: InputMessageTypes;
    /**
     * Collection of modules to include and respective options. The only configurable modules are the following: imageUpload, videoUpload, attachmentUpload and toolbar.aliases.embed
     */
    modules?: string;
    /**
     * Defines the component name.
     */
    name?: string;
    /**
     * Placeholder text to show when editor is empty.
     */
    placeholder: string;
    /**
     * If the component is required.
     */
    required: boolean;
    /**
     * DOM Element or a CSS selector for a DOM Element, specifying which container has the scrollbars (i.e. `overflow-y: auto`), if has been changed from the default editor container with custom CSS.
     */
    scrollingContainer: HTMLElement | string;
    /**
     * Use strict comparison for objects.
     */
    strict: boolean;
    /**
     * Inline styles for editor, in a JSON format
     */
    styles?: string;
    /**
     * Defines the dropdown configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    tooltipConfig: DropdownConfig;
    /**
     * Editor value
     */
    value: InputRichTextValue;
    /**
     * Defines a char threshold after which users are notified that they are about to exceed `characterLimit`.
     */
    warningThreshold: number;
}
/** The event an `onWpp*` prop of `WppInputRichText` receives: its `detail`, dispatched on the element. */
export interface WppInputRichTextCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppInputRichTextElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppInputRichText`, this library's `JSX.WppInputRichText` (`docs/api/README.md` §1). */
        interface WppInputRichText extends WppInputRichTextOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppInputRichText`); `HTMLWppInputRichTextElement` extends it. */
        interface WppInputRichText extends Readonly<WppInputRichTextElementProps> {
        }
    }
}
declare global {
    /** What a `WppInputRichText` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppInputRichTextElement extends WppElement<Components.WppInputRichText> {
    }
}
export {};
