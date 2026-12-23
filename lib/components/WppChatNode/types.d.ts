/**
 * The public types of `wpp-chat-node` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export type WppChatNodeSize = 'sm' | 'md';
export interface ChatNodeMessageAttachment {
    name: string;
    type: string;
    url?: string;
    thumbnailUrl?: string;
    alt?: string;
}
export interface ChatNodeMessageAction {
    id: string;
    icon: `wpp-icon-${string}`;
    label: string;
    /**
     * Renders the action in its active (toggled-on) state, e.g. a pinned response. Leave it
     * undefined and the action is UNCONTROLLED — the component tracks the toggle itself (per
     * message), so a pin flips with no wiring. Set it and you own the state.
     */
    isActive?: boolean;
    /** Icon rendered while `isActive` is `true`. Falls back to `icon`. */
    activeIcon?: `wpp-icon-${string}`;
    /** Tooltip and accessible label used while `isActive` is `true`. Falls back to `label`. */
    activeLabel?: string;
}
export interface ChatNodeMessage {
    id: string;
    content: string;
    role: 'user' | 'assistant';
    attachments?: ChatNodeMessageAttachment[];
    actions?: ChatNodeMessageAction[];
    /**
     * Token count for this response, already formatted for display (e.g. `'30,000'`). The footer tag is
     * rendered only when this is a non-empty string, so omit it for the Auto/Premium model options.
     */
    tokenCount?: string;
    /** Icon rendered beside `tokenCount`. Defaults to `wpp-icon-premium`. */
    tokenCountIcon?: `wpp-icon-${string}`;
}
export interface ChatNodeAvatarConfig {
    /** Name to show abbreviated initials */
    name?: string;
    /** Icon component name (e.g. 'wpp-icon-ai') */
    icon?: string;
    /** Avatar background color */
    color?: string;
}
export interface ChatNodeAction {
    icon: `wpp-icon-${string}`;
    label: string;
}
/**
 * A single selectable level inside the Reasoning or Verbosity submenu.
 *
 * Both the `label` and the optional `caption` are supplied by the consumer, because the
 * wording is per-LLM data owned by the platform — the component renders whatever it is
 * given and hard-codes none of it. An option without a `caption` renders a single-line row.
 */
export interface ChatNodeModelConfigOption {
    id: string;
    label: string;
    caption?: string;
}
/**
 * Which of the two level submenus a piece of plumbing belongs to. The pair is fixed by the
 * design — a model offers reasoning levels, verbosity levels, or both — so it is an explicit
 * union rather than an open string.
 */
export type ChatNodeModelOptionsKind = 'reasoning' | 'verbosity';
export interface ChatNodeModel {
    id: string;
    label: string;
    /**
     * Brand/model logo image URL rendered inside the model-selector logo avatar. Without one, the
     * avatar shows the initials of `label`.
     */
    logo?: string;
    /**
     * Reasoning levels offered by this model. When non-empty, selecting this model adds a
     * "Reasoning" row to the model dropdown that opens a submenu of these options; omit it
     * (or pass an empty array) and no Reasoning row is rendered.
     */
    reasoningOptions?: ChatNodeModelConfigOption[];
    /**
     * Verbosity levels offered by this model. Behaves exactly like `reasoningOptions` but
     * drives the "Verbosity" row. Only supply it for models that actually support verbosity
     * — omitting it is how a model opts out of the row.
     */
    verbosityOptions?: ChatNodeModelConfigOption[];
}
export interface ChatNodeDefaultModel extends ChatNodeModel {
    caption: string;
}
/**
 * A model option surfaced by the selector: either a built-in default option
 * (`ChatNodeDefaultModel`) or a dev-provided `ChatNodeModel`.
 *
 * Declared as a single named alias rather than an inline `ChatNodeModel | ChatNodeDefaultModel`
 * union in the event type: an exported name apps import, kept as released.
 */
export type ChatNodeSelectableModel = ChatNodeModel | ChatNodeDefaultModel;
export type ChatNodeSelectedModel = 'auto' | 'premium' | ChatNodeModel;
/**
 * Resulting state of the model's option selection, emitted by both `wppReasoningSelect`
 * and `wppVerbositySelect` so a consumer never has to mirror the component's internals:
 * whichever level was just picked, the payload always describes the full selection.
 *
 * `reasoning` / `verbosity` are `null` when the model offers no such options, or when the
 * consumer has not selected a level yet.
 */
export interface ChatNodeModelOptionsEventDetail {
    model: ChatNodeModel;
    reasoning: ChatNodeModelConfigOption | null;
    verbosity: ChatNodeModelConfigOption | null;
}
/**
 * Payload of `wppSend`. `model` and the two levels ride along so a consumer can forward the
 * request to the backend without mirroring the selector's state; the levels are omitted
 * entirely when the selected model offers none or nothing is selected yet.
 */
export interface ChatNodeSendEventDetail {
    message: string;
    model?: ChatNodeSelectableModel;
    reasoning?: ChatNodeModelConfigOption;
    verbosity?: ChatNodeModelConfigOption;
}
export interface ChatNodeMessageActionClickDetail {
    message: ChatNodeMessage;
    action: ChatNodeMessageAction;
}
export interface ChatNodeMicEventDetail {
    /** `true` when the microphone just started listening, `false` when it stopped. */
    isRecording: boolean;
}
export interface ChatNodeLocales {
    attachAction: string;
    actionsMenu: string;
    messageInputLabel: string;
    messageInput: string;
    sendMessage: string;
    stopResponse: string;
    /** Accessible label for the re-run action shown when `isReRun` is true. */
    reRunResponse: string;
    copyMessageAction: string;
    /** Tooltip, accessible label and live-region announcement shown while the copy confirmation is visible. */
    copiedMessageAction: string;
    /** Tooltip and accessible label for the pin action while the message is not pinned. */
    pinMessageAction: string;
    /** Tooltip and accessible label for the pin action while the message is pinned. */
    unpinMessageAction: string;
    /** Visually hidden label read before a message's token count, so the figure is not announced bare. */
    tokenCountLabel: string;
    /** Accessible name for the horizontally scrollable attachments strip (a keyboard tab stop). */
    attachmentsRegionLabel: string;
    /** Accessible label for the audio-record button when idle. */
    audioRecordAction: string;
    /** Accessible label for the audio-record button while listening. */
    audioStopRecordAction: string;
    /** BCP-47 language tag used by the SpeechRecognition engine (e.g. `en-US`). */
    audioLanguage: string;
    /** Accessible label for the model-selector trigger (logo avatar). */
    modelSelectorLabel: string;
    /** Label for the built-in "Auto" default model option. */
    modelAutoOptionLabel: string;
    /** Caption shown under the "Auto" default model option. */
    modelAutoOptionCaption: string;
    /** Label for the built-in "Premium" default model option. */
    modelPremiumOptionLabel: string;
    /** Caption shown under the "Premium" default model option. */
    modelPremiumOptionCaption: string;
    /** Label for the "Select model or agent" action shown when no `modelOptions` are provided. */
    modelSelectorListItemLabel: string;
    /** Label for the row that opens the Reasoning submenu. */
    modelReasoningLabel: string;
    /** Label for the row that opens the Verbosity submenu. */
    modelVerbosityLabel: string;
    /** Announced politely when a response starts generating. */
    responseGeneratingAnnouncement?: string;
    /** Announced politely when a response has finished. */
    responseReadyAnnouncement?: string;
    /** Visually hidden speaker label read before each of the user's messages. */
    userMessageLabel?: string;
    /** Visually hidden speaker label read before each assistant message. */
    assistantMessageLabel?: string;
    /** The token count's accessible name: `{label}` is replaced with `tokenCountLabel`, `{count}` with the message's `tokenCount`. */
    tokenCountTemplate?: string;
    /** Visually hidden text announced before the error message, identifying the node in error: `{nodeTitle}` is replaced with the node's title. */
    errorAnnouncement?: string;
    /** Accessible label of the button that closes the error message. */
    dismissErrorAction?: string;
    /** Accessible label and tooltip of the settings button, after the `+` button. */
    settingsAction?: string;
}
/** The props of `wpp-chat-node`, all optional — published as `JSX.WppChatNode`. */
interface WppChatNodeOwnProps {
    /**
     * Entries in the `+` menu, each an icon and a label. Empty (the default), `+` is a plain button firing `onWppAttach`; with entries it opens the menu, and choosing one fires `onWppActionClick` with it.
     */
    actions?: ChatNodeAction[];
    /**
     * The 32 px round avatar beside each assistant message: initials of `name`, an `icon` (`wpp-icon-ai` by default) or a `color`. `false` shows none, the message starting at the body's edge.
     */
    assistantAvatarConfig?: ChatNodeAvatarConfig | false;
    /**
     * Puts the node in error: a 1 px `--wpp-color-border-negative` border round it and the message in an error alert floating 8 px above the chat bar, announced; past two lines it is cut with an ellipsis, shown whole in a tooltip below it and a Tab stop. At size `md` the error icon also shows in the header, and the alert's close button dismisses the message (`onWppDismissError`); the icon then holds it in a tooltip and is a Tab stop. At size `sm` the alert has no close button. A new message shows it again; `undefined` (default) clears the error. While loading, no red border.
     */
    errorMessage?: string | undefined;
    /**
     * Running: a rotating brand halo round the node (at size `md` the chat card kept to one row, with no border, as idle), and Stop as the primary action, at either size. It replaces the selected border.
     */
    isLoading?: boolean;
    /**
     * Re-run (a refresh icon) as the primary action, shown even with an empty message. Stop wins over it while loading.
     */
    isReRun?: boolean;
    /**
     * Selected: a 1 px `--wpp-color-border-brand` border round the node, as when the user works in it; at size `md` the chat card grows, its message field above its buttons, with the same border. Not shown while loading.
     */
    isSelected?: boolean;
    /**
     * Replaces any of the node's texts: the buttons' and the message field's names and tooltips, the field's placeholder, the model menu's rows, the speech recogniser's language (`audioLanguage`), and this library's additions: what is announced when a response starts and finishes (`responseGeneratingAnnouncement`, `responseReadyAnnouncement`), the speaker read before each message (`userMessageLabel`, `assistantMessageLabel`), the token count's name (`tokenCountTemplate`), what is read before an error message (`errorAnnouncement`, `{nodeTitle}` replaced with the title), its close button's name (`dismissErrorAction`) and the settings button's (`settingsAction`). Keys left out keep their English default.
     */
    locales?: Partial<ChatNodeLocales>;
    /**
     * The buttons under each assistant message, unless the message sets its own `actions`: an action with `activeIcon` or `activeLabel` is a toggle (pressed while active). Left out: Copy and Pin, in the `locales` language. `[]` shows none.
     */
    messageActions?: ChatNodeMessageAction[];
    /**
     * The models listed in the model menu after Auto and Premium. Empty (the default), the menu ends with "Select model or agent", which fires `onWppModelBrowse`. A model's `reasoningOptions` and `verbosityOptions` add Reasoning and Verbosity rows, each opening its levels.
     */
    modelOptions?: ChatNodeModel[];
    /**
     * The header's title, on one line, cut with an ellipsis; its tooltip shows the whole title only while it is cut. It also names the node and its scrolling body for screen readers. Not shown at size `sm`.
     */
    nodeTitle?: string;
    /**
     * Emitted when an entry of the `+` menu is chosen, with that entry, and when the settings button after
     * `+` is clicked (this library's addition), with `{ icon: 'wpp-icon-gear', label }`, its label
     * `locales.settingsAction`. Bubbles.
     */
    onWppActionClick?: (event: WppChatNodeCustomEvent<ChatNodeAction>) => void;
    /**
     * Emitted when `+` is clicked while `actions` is empty. Bubbles.
     */
    onWppAttach?: (event: WppChatNodeCustomEvent<void>) => void;
    /**
     * Emitted when the error message's close button is clicked (size `md`). The error icon stays in the header until `errorMessage` is cleared.
     */
    onWppDismissError?: (event: WppChatNodeCustomEvent<void>) => void;
    /**
     * Emitted when a button under an assistant message (or its token count, id `tokenCount`) is clicked, with the message and the action - a toggle's `isActive` as it ends.
     */
    onWppMessageActionClick?: (event: WppChatNodeCustomEvent<ChatNodeMessageActionClickDetail>) => void;
    /**
     * Emitted when listening starts or stops - the microphone pressed, the browser ending it, a send, or the node removed while listening - with `isRecording`. Bubbles.
     */
    onWppMic?: (event: WppChatNodeCustomEvent<ChatNodeMicEventDetail>) => void;
    /**
     * Emitted when "Select model or agent" is chosen (shown only while `modelOptions` is empty).
     */
    onWppModelBrowse?: (event: WppChatNodeCustomEvent<void>) => void;
    /**
     * Emitted when a model is chosen from the menu, with the model, after the level events its change causes. Bubbles.
     */
    onWppModelSelect?: (event: WppChatNodeCustomEvent<ChatNodeSelectableModel>) => void;
    /**
     * Emitted when Re-run is clicked. Bubbles.
     */
    onWppReRun?: (event: WppChatNodeCustomEvent<void>) => void;
    /**
     * Emitted when a reasoning level is picked, or the component sets one (a model chosen or set, a default at mount), with the model and both levels.
     */
    onWppReasoningSelect?: (event: WppChatNodeCustomEvent<ChatNodeModelOptionsEventDetail>) => void;
    /**
     * Emitted when the message is sent - Enter in the field (not while composing text or while a response is on its way) or the send button - with the trimmed message, the model and its levels. Bubbles.
     */
    onWppSend?: (event: WppChatNodeCustomEvent<ChatNodeSendEventDetail>) => void;
    /**
     * Emitted when Stop is clicked while a response is on its way. Bubbles.
     */
    onWppStop?: (event: WppChatNodeCustomEvent<void>) => void;
    /**
     * Emitted when a verbosity level is picked, or the component sets one, as `onWppReasoningSelect`.
     */
    onWppVerbositySelect?: (event: WppChatNodeCustomEvent<ChatNodeModelOptionsEventDetail>) => void;
    /**
     * The selected model, shown as the selector's logo, in its button, and checked in its menu: `'auto'`, `'premium'` or one of `modelOptions`. A pick from the menu changes it; setting it from the app changes it too, and either way its levels become the ones last chosen for that model, else its defaults.
     */
    model?: ChatNodeSelectedModel;
    /**
     * The id of the selected reasoning level among the selected model's `reasoningOptions`, checked in its submenu; an id it does not offer checks nothing. Left unset, the model's default level (Auto, else Medium) is chosen and `onWppReasoningSelect` fires. A pick changes it.
     */
    selectedReasoning?: string;
    /**
     * The id of the selected verbosity level among the selected model's `verbosityOptions`, as `selectedReasoning` (default Medium).
     */
    selectedVerbosity?: string;
    /**
     * `m`: a 280 x 280 px node at least (up to 440 x 600 px) on the page background, with a 64 px white header, the messages body and the chat bar as a white card at its foot - one 48 px row, or 120 px while selected or worked in. `s`: the 64 px chat bar alone, on white; messages are kept but not shown.
     */
    size?: WppChatNodeSize;
    /**
     * The 32 px round avatar beside each of the user's messages, as `assistantAvatarConfig`. `false` (the default) shows none.
     */
    userAvatarConfig?: ChatNodeAvatarConfig | false;
}
/**
 * The component's props: its own props (`JSX.WppChatNode`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppChatNodeProps extends WppChatNodeOwnProps, Omit<WppBaseProps<HTMLWppChatNodeElement>, keyof WppChatNodeOwnProps> {
}
/** The own props as the element exposes them (`Components.WppChatNode`). */
interface WppChatNodeElementProps {
    /**
     * Defines the actions available from the `+` button. When empty (the default), the `+` button is a plain action that emits `wppAttach` on click. When it contains at least one action, the `+` button instead opens a dropdown listing them, and selecting one emits `wppActionClick` with the chosen action.
     */
    actions: ChatNodeAction[];
    /**
     * Defines the assistant avatar configuration. Set to `false` to hide the assistant avatar.
     */
    assistantAvatarConfig: ChatNodeAvatarConfig | false;
    /**
     * Defines the error message of the node. When provided, the node is rendered in the error state.
     */
    errorMessage: string | undefined;
    /**
     * Defines whether the node is in a loading state. If true, the border animates.
     */
    isLoading: boolean;
    /**
     * If `true`, the primary action shows a re-run affordance (refresh icon) that lets the user re-run the last response. Takes precedence over the send action but not over the stop action shown while loading.
     */
    isReRun: boolean;
    /**
     * Defines whether the node is in the selected/active state. Shows a blue border.
     */
    isSelected: boolean;
    /**
     * Indicates the locales for the chat-node component.
     */
    locales: Partial<ChatNodeLocales>;
    /**
     * Defines action buttons shown below assistant messages. If omitted, localized default actions are shown. Set to an empty array to hide them.
     */
    messageActions?: ChatNodeMessageAction[];
    /**
     * Defines the list of AI models offered by the AI model selector on the chat bar. The selector always renders a dropdown that starts with the built-in default options ("Auto" / "Premium"). When this array is empty, the dropdown additionally renders a "Select model or agent" action that emits `wppModelBrowse` when clicked; otherwise the provided models are listed below the defaults. Picking any model emits `wppModelSelect`. Each model's avatar shows its `logo`, else the initials of its `label`.
     */
    modelOptions: ChatNodeModel[];
    /**
     * Defines the title of the node, displayed in the header.
     */
    nodeTitle: string;
    /**
     * Defines the selected AI model. Accepts a built-in default option (`'auto'` / `'premium'`) or one of the provided `modelOptions`. Defaults to `'auto'`. The component keeps this in sync when the user picks a model from the dropdown; it can also be set externally when selection follows a different flow (e.g. from a side-modal).
     */
    model: ChatNodeSelectedModel;
    /**
     * Id of the currently selected reasoning level. It must match the `id` of one of the selected model's `reasoningOptions`; an id that matches nothing leaves the submenu with no row checked rather than silently selecting a level the consumer did not ask for. Leave it unset for "no level chosen". Picking a different model from the dropdown clears it, because option ids are scoped to a model.
     */
    selectedReasoning?: string;
    /**
     * Id of the currently selected verbosity level, matched against the selected model's `verbosityOptions`. Behaves exactly like `selectedReasoning`.
     */
    selectedVerbosity?: string;
    /**
     * Defines the chat node size. `'sm'` renders the compact chat bar only. `'s'` and `'m'` are not accepted.
     */
    size: WppChatNodeSize;
    /**
     * Defines the user avatar configuration. Set to `false` to hide the user avatar.
     */
    userAvatarConfig: ChatNodeAvatarConfig | false;
}
/** The component's ref methods. */
interface WppChatNodeMethods {
    /**
     * Programmatically add a message (user or assistant) to the chat body.
     */
    addMessage(message: ChatNodeMessage): Promise<void>;
    /**
     * Append text to the last assistant message (for streaming).
     */
    appendChunk(chunk: string): Promise<void>;
    /**
     * Programmatically update an already-added message, merging `changes` over it.  Messages live in the component's internal state, so this is the only way to change one after it has been added — needed for controlled per-message action state such as flipping a pin's `isActive`. Unknown ids are ignored.
     */
    updateMessage(id: string, changes: Partial<ChatNodeMessage>): Promise<void>;
}
/** The event an `onWpp*` prop of `WppChatNode` receives: its `detail`, dispatched on the element. */
export interface WppChatNodeCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppChatNodeElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppChatNode` (`JSX.WppChatNode`, `docs/api/README.md` §1). */
        interface WppChatNode extends WppChatNodeOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppChatNode`); `HTMLWppChatNodeElement` extends it. */
        interface WppChatNode extends Readonly<WppChatNodeElementProps>, WppChatNodeMethods {
        }
    }
}
declare global {
    /** What a `WppChatNode` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppChatNodeElement extends WppElement<Components.WppChatNode> {
    }
}
export {};
