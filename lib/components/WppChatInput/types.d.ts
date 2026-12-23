/**
 * The public types of `wpp-chat-input` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { AcceptConfig, FileItemType, FileUploadEventDetail, FileUploadResultFormaType } from '../WppFileUpload/types.js';
export interface ChatInputLocaleInterface {
    placeholder: string;
    minimizedDescription: string;
    actionsToolbarLabel: string;
    leftActionsGroupLabel: string;
    rightActionsGroupLabel: string;
    sendLabel: string;
    /** Localized label used by the stop action when `isGenerating` is true. */
    stopLabel: string;
    attachLabel: string;
    voiceLabel: string;
    attachmentsLabel: string;
    messageInputLabel: string;
    actionsMenuLabel: string;
    audioRecordButtonLabel: string;
    audioStopRecordButtonLabel: string;
    audioLanguage: string;
    modelSelectorBtnLabel: string;
    modelAutoOptionLabel: string;
    modelAutoOptionCaption: string;
    modelPremiumOptionLabel: string;
    modelPremiumOptionCaption: string;
    modelSelectorListItemLabel: string;
    modelReasoningLabel: string;
    modelVerbosityLabel: string;
    /** Accessible name of the settings button, after the `+` button. */
    settingsLabel?: string;
}
export type ChatInputAriaProps = {
    minimizedTrigger?: Pick<AriaProps, 'label' | 'describedby' | 'controls' | 'expanded'>;
    textarea?: Pick<AriaProps, 'label' | 'describedby'> & {
        invalid?: 'true' | 'false';
    };
    sendButton?: Pick<AriaProps, 'label'>;
    /** Override the accessible label for the stop action shown while `isGenerating` is true. */
    stopButton?: Pick<AriaProps, 'label'>;
    attachButton?: Pick<AriaProps, 'label' | 'pressed'>;
    actionsMenuButton?: Pick<AriaProps, 'label' | 'expanded' | 'haspopup'>;
    audioRecordButton?: Pick<AriaProps, 'label'>;
    audioStopRecordButton?: Pick<AriaProps, 'label'>;
    actionsToolbar?: {
        label?: string;
    };
    leftActionsGroup?: {
        label?: string;
    };
    rightActionsGroup?: {
        label?: string;
    };
};
export type ActionsMenuToggleEventDetail = {
    open: boolean;
};
/**
 * Describes a single entry rendered inside the consolidated actions menu
 * (the `wpp-icon-plus` dropdown). The component renders a `wpp-list-item`
 * per entry; the `icon` must correspond to a valid wpp-icon component name
 * (e.g. `'wpp-icon-attach'`, `'wpp-icon-pinned'`).
 *
 * The reserved id `'upload'` automatically wires the item to the input's file
 * picker, so consumers do not need extra plumbing to add an "Upload file" entry.
 */
export interface ChatInputAction {
    id: string;
    icon: string;
    label: string;
    disabled?: boolean;
}
export type ChatInputActionItemClickEventDetail = ChatInputAction;
export interface ChatInputAttributes {
    textarea?: {
        id?: string;
        name?: string;
        autocomplete?: string;
        maxLength?: number;
    };
    attachmentsInput?: {
        id?: string;
        name?: string;
        accept?: string;
        multiple?: boolean;
    };
}
export interface ChatInputFileUploadLocales {
    sizeError: string;
    formatError: string;
    limitError: string;
    /**
     * Accessible label of an attachment's delete control.
     */
    removeFile?: (name: string) => string;
    /**
     * Accessible name of the progress indicator shown while an attachment is processing.
     */
    uploadProgress?: (name: string) => string;
    /**
     * The toast shown when files attach while out of view: `count` the files just added. "1 File Uploaded Successfully" by default.
     */
    uploadSuccess?: (count: number) => string;
    /**
     * The toast shown when files just added fail (size, format or the validator): `count` those that failed. "1 File Upload FAILED" by default.
     */
    uploadError?: (count: number) => string;
}
export interface SendEventDetail {
    message: string;
    attachments?: FileItemType[];
    /**
     * The model the message was sent with. Optional only so the existing payload stays
     * backwards compatible — the component always populates it.
     */
    model?: ChatInputSelectableModel;
    /**
     * The reasoning level in force when the message was sent. Omitted entirely when the
     * selected model offers no `reasoningOptions` or nothing is selected yet.
     */
    reasoning?: ChatInputModelConfigOption;
    /**
     * The verbosity level in force when the message was sent. Omitted entirely when the
     * selected model offers no `verbosityOptions` or nothing is selected yet.
     */
    verbosity?: ChatInputModelConfigOption;
}
export interface FileUploadConfig {
    format?: FileUploadResultFormaType;
    multiple: boolean;
    maxFiles: number;
    size: number;
    acceptConfig: AcceptConfig;
    validator?: (file: FileItemType) => string | null;
    showOnlyNewErrors: boolean;
    controlled: boolean;
    locales: ChatInputFileUploadLocales;
}
/**
 * ChatInputSize defines the available size variants for the chat input.
 *
 * 'sm' - Simple variant with a minimized preview state (expands on click)
 * 'md' - Default (full) variant
 *
 * Figma's size names: `s` and `m` are not accepted (`docs/api/README.md` section 2.7).
 */
export type ChatInputSize = 'sm' | 'md';
export type MessageChangeEventDetail = {
    value: string;
};
/**
 * A single selectable level inside the Reasoning or Verbosity submenu.
 *
 * Both the `label` and the optional `caption` are supplied by the consumer, because the
 * wording is per-LLM data owned by the platform — the component renders whatever it is
 * given and hard-codes none of it. An option without a `caption` renders a single-line row.
 */
export interface ChatInputModelConfigOption {
    id: string;
    label: string;
    caption?: string;
}
/**
 * Which of the two level submenus a piece of plumbing belongs to. The pair is fixed by the
 * design — a model offers reasoning levels, verbosity levels, or both — so it is an explicit
 * union rather than an open string.
 */
export type ChatInputModelOptionsKind = 'reasoning' | 'verbosity';
export interface ChatInputModel {
    id: string | number;
    label: string;
    logo: string;
    /**
     * Reasoning levels offered by this model. When non-empty, selecting this model adds a
     * "Reasoning" row to the model dropdown that opens a submenu of these options; omit it
     * (or pass an empty array) and no Reasoning row is rendered.
     */
    reasoningOptions?: ChatInputModelConfigOption[];
    /**
     * Verbosity levels offered by this model. Behaves exactly like `reasoningOptions` but
     * drives the "Verbosity" row. Only supply it for models that actually support verbosity
     * — omitting it is how a model opts out of the row.
     */
    verbosityOptions?: ChatInputModelConfigOption[];
}
export interface ChatInputDefaultModel extends ChatInputModel {
    caption: string;
}
/**
 * A model option surfaced by the selector: either a built-in default option
 * (`ChatInputDefaultModel`) or a dev-provided `ChatInputModel`.
 *
 * A named, exported alias, as released: the type of the `onWppModelSelect` event's detail (on
 * `WppChat` too) and of `SendEventDetail.model`, which apps import by this name.
 */
export type ChatInputSelectableModel = ChatInputModel | ChatInputDefaultModel;
export type ChatInputSelectedModel = 'auto' | 'premium' | ChatInputModel;
/**
 * Resulting state of the model's option selection, emitted by both `wppReasoningSelect`
 * and `wppVerbositySelect` so a consumer never has to mirror the component's internals:
 * whichever level was just picked, the payload always describes the full selection.
 *
 * `reasoning` / `verbosity` are `null` when the model offers no such options, or when the
 * consumer has not selected a level yet.
 */
export interface ChatInputModelOptionsEventDetail {
    model: ChatInputModel;
    reasoning: ChatInputModelConfigOption | null;
    verbosity: ChatInputModelConfigOption | null;
}
export interface ChatInputMicEventDetail {
    /** `true` when the microphone just started listening, `false` when it stopped. */
    isRecording: boolean;
}
/** The props of `wpp-chat-input`, all optional — published as `JSX.WppChatInput`. */
interface WppChatInputOwnProps {
    /**
     * Entries in the "+" menu after Upload, each a list item with its icon (by its tag name) and label;
     * choosing one fires `onWppActionsMenuItemClick`. Upload, always first, also opens the file picker.
     */
    actions?: ChatInputAction[];
    /**
     * Names for screen readers, overriding `locales`: `textarea` (and its `describedby`, `invalid`),
     * `sendButton`, `stopButton`, `attachButton`, `actionsMenuButton`, `audioRecordButton`,
     * `audioStopRecordButton`, `minimizedTrigger` (size `sm` at rest) and the toolbar's groups.
     */
    ariaProps?: ChatInputAriaProps;
    /**
     * The files attached, as chat cards above the text. The component's own as files are added or
     * removed, unless `fileUploadConfig.controlled`, when this list is the list.
     */
    attachments?: FileItemType[];
    /**
     * How long typing waits before `onWppMessageChanged`, in ms (default 300).
     */
    debounceDelay?: number;
    /**
     * `onWppMessageChanged` fires once typing pauses (default); off, on every keystroke.
     */
    debounceEnabled?: boolean;
    /**
     * Fades the whole input to 40 % (`--wpp-opacity-40`), its parts in their usual colours, with a lighter shadow, and
     * takes no typing, clicks or files.
     */
    disabled?: boolean;
    /**
     * How attached files are read and checked: `format` of the result, `multiple`, `maxFiles` (0: any),
     * `size` (MB), `acceptConfig` (MIME types and extensions), a `validator`, `showOnlyNewErrors`,
     * `controlled`, and the error texts in `locales`.
     */
    fileUploadConfig?: Partial<FileUploadConfig>;
    /**
     * Attributes for the native fields: the text field's `id`, `name`, `autocomplete`, `maxLength`; the
     * file input's `id`, `name`, `accept`, `multiple`.
     */
    htmlAttributes?: ChatInputAttributes;
    /**
     * A response is generating: an arc turns round the input's edge with a soft glow behind it (none while
     * `disabled`), and Send becomes Stop, a 32 px outlined button (`onWppStop`).
     */
    isGenerating?: boolean;
    /**
     * The texts, in English by default: the `placeholder`, the buttons' and groups' names, the
     * microphone's `audioLanguage`, and the model selector's labels (Auto, Premium, Reasoning,
     * Verbosity, "Select model or agent"); this library's addition: the settings button's name
     * (`settingsLabel`).
     */
    locales?: Partial<ChatInputLocaleInterface>;
    /**
     * The AI models in the selector, after Auto and Premium; a model's `reasoningOptions` and
     * `verbosityOptions` add Reasoning and Verbosity submenus. Empty (default): a "Select model or agent"
     * entry instead, firing `onWppModelBrowse`.
     */
    modelOptions?: ChatInputModel[];
    /**
     * The settings button after "+" clicked (this library's addition). `detail`: the action,
     * `{ id: 'settings', icon: 'wpp-icon-gear', label }`, its label `locales.settingsLabel`.
     */
    onWppActionClick?: (event: WppChatInputCustomEvent<ChatInputAction>) => void;
    /**
     * A "+" menu entry chosen, Upload included. `detail`: the action.
     */
    onWppActionsMenuItemClick?: (event: WppChatInputCustomEvent<ChatInputActionItemClickEventDetail>) => void;
    /**
     * The "+" menu opened or closed. `detail`: `{ open }`.
     */
    onWppActionsMenuToggle?: (event: WppChatInputCustomEvent<ActionsMenuToggleEventDetail>) => void;
    /**
     * The attached files changed: added, removed, or cleared by a send. `detail`: `value` (the files
     * without an error), `errorFiles`, `hasError` and `files` (all of them).
     */
    onWppChange?: (event: WppChatInputCustomEvent<FileUploadEventDetail>) => void;
    /**
     * The message typed or dictated, once typing pauses (`debounceEnabled`). `detail`: `{ value }`;
     * pass it back as `textValue` to keep the two in step.
     */
    onWppMessageChanged?: (event: WppChatInputCustomEvent<MessageChangeEventDetail>) => void;
    /**
     * The microphone started or stopped listening. `detail`: `{ isRecording }`.
     */
    onWppMic?: (event: WppChatInputCustomEvent<ChatInputMicEventDetail>) => void;
    /**
     * "Select model or agent" chosen (shown when `modelOptions` is empty).
     */
    onWppModelBrowse?: (event: WppChatInputCustomEvent<void>) => void;
    /**
     * A model chosen. `detail`: the model.
     */
    onWppModelSelect?: (event: WppChatInputCustomEvent<ChatInputSelectableModel>) => void;
    /**
     * A reasoning level set, by the user or as the model's default. `detail`: the model with both
     * levels.
     */
    onWppReasoningSelect?: (event: WppChatInputCustomEvent<ChatInputModelOptionsEventDetail>) => void;
    /**
     * Send clicked or Enter pressed with a message or files. `detail`: the `message`, the files, the
     * `model` and its levels. The message and files are then cleared.
     */
    onWppSend?: (event: WppChatInputCustomEvent<SendEventDetail>) => void;
    /**
     * Stop clicked while `isGenerating`.
     */
    onWppStop?: (event: WppChatInputCustomEvent<void>) => void;
    /**
     * A verbosity level set, by the user or as the model's default. `detail`: the model with both
     * levels.
     */
    onWppVerbositySelect?: (event: WppChatInputCustomEvent<ChatInputModelOptionsEventDetail>) => void;
    /**
     * The model in use: `'auto'` (default), `'premium'` or one of `modelOptions`; the selector shows it,
     * with its reasoning level. The component's own as the user picks one.
     */
    model?: ChatInputSelectedModel;
    /**
     * The selected model's reasoning level, by its option's `id`. Unset, the model's default (Auto,
     * else Medium); changing model restores the level last chosen for it.
     */
    selectedReasoning?: string;
    /**
     * The selected model's verbosity level, by its option's `id`, as `selectedReasoning` (default
     * Medium).
     */
    selectedVerbosity?: string;
    /**
     * `md` (default): the text field and its toolbar, 12 px corners. `sm`: one line at rest - "+", the
     * text, the model's logo, the microphone - opening to the full input when used, 8 px corners. `s` and `m`
     * are not accepted (Figma's names only).
     */
    size?: ChatInputSize;
    /**
     * The message, set by the app; typing changes the component's own and fires
     * `onWppMessageChanged`.
     */
    textValue?: string;
    /**
     * The input's stacking order (default 100).
     */
    zIndex?: number;
}
/** Internal props: on the element, never in `JSX.WppChatInput` — for this library's own components to pass. */
interface WppChatInputInternalProps {
    /**
     * Whether the mic button is enabled.
     */
    enableMic?: boolean;
}
/**
 * The component's props: its own props (`JSX.WppChatInput`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppChatInputProps extends WppChatInputOwnProps, WppChatInputInternalProps, Omit<WppBaseProps<HTMLWppChatInputElement>, keyof WppChatInputOwnProps | keyof WppChatInputInternalProps> {
}
/** The own props as the element exposes them (`Components.WppChatInput`). */
interface WppChatInputElementProps {
    /**
     * Defines the entries shown in the consolidated actions menu (the `wpp-icon-plus` dropdown rendered at the start of the left toolbar). By default, the menu always renders the `upload` action. Use this to consolidate auxiliary actions (translate, pinboard, upload, etc.) behind a single "plus" affordance.
     */
    actions: ChatInputAction[];
    /**
     * Typed ARIA overrides. Only supported htmlAttributes exposed.
     */
    ariaProps?: ChatInputAriaProps;
    /**
     * Defines the files list
     */
    attachments: FileItemType[];
    /**
     * Debounce delay in milliseconds.
     */
    debounceDelay: number;
    /**
     * If set to `true`, enable debounce for onInput event.
     */
    debounceEnabled: boolean;
    /**
     * If `true`, the chat input is disabled.
     */
    disabled: boolean;
    /**
     * Whether the mic button is enabled.
     */
    enableMic: boolean;
    /**
     * Configuration object for file upload functionality.
     */
    fileUploadConfig?: Partial<FileUploadConfig>;
    /**
     * Grouped element htmlAttributes (textarea + file input).
     */
    htmlAttributes?: ChatInputAttributes;
    /**
     * If `true`, displays a stop action for an in-progress AI response.
     */
    isGenerating: boolean;
    /**
     * Locales (visual strings). Will be merged into _locales.
     */
    locales: Partial<ChatInputLocaleInterface>;
    /**
     * Defines the list of AI models that will be rendered in the `modelOptions` dropdowns. If the array is empty, the dropdown will render an additional action: "Select model or agent" that, when clicked, will emit the `wppModelBrowse` event.
     */
    modelOptions: ChatInputModel[];
    /**
     * Defines the ID of the selected AI model. Used when the initial selected model should be different than the default value ("Auto"). This property should be used when selecting the AI model follows a different flow than that of the component (E.g: selecting model from a side-modal).
     */
    model: ChatInputSelectedModel;
    /**
     * Id of the currently selected reasoning level. It must match the `id` of one of the selected model's `reasoningOptions`; an id that matches nothing leaves the submenu with no row checked rather than silently selecting a level the consumer did not ask for. Leave it unset for "no level chosen" — the trigger label then carries no reasoning suffix. Picking a different model from the dropdown clears it, because option ids are scoped to a model.
     */
    selectedReasoning?: string;
    /**
     * Id of the currently selected verbosity level, matched against the selected model's `verbosityOptions`. Behaves exactly like `selectedReasoning`, except that verbosity is never shown in the trigger label.
     */
    selectedVerbosity?: string;
    /**
     * Size of the component.
     */
    size: ChatInputSize;
    /**
     * Text value used to set the input message content. When user input occurs, a `wppMessageChanged` event is emitted. The new value should be assigned to this property to maintain synchronization with the input field.
     */
    textValue: string;
    /**
     * Defines the z-index of the WppChatInput.
     */
    zIndex: number;
}
/** The event an `onWpp*` prop of `WppChatInput` receives: its `detail`, dispatched on the element. */
export interface WppChatInputCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppChatInputElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppChatInput` (`docs/api/README.md` §1). */
        interface WppChatInput extends WppChatInputOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppChatInput`); `HTMLWppChatInputElement` extends it. */
        interface WppChatInput extends Readonly<WppChatInputElementProps> {
        }
    }
}
declare global {
    /** What a `WppChatInput` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppChatInputElement extends WppElement<Components.WppChatInput> {
    }
}
export {};
