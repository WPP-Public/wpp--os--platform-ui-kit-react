/**
 * The public types of `wpp-chat` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { ChatMessageActionClickDetail, ChatMessageLocales } from '../WppChatMessage/types.js';
import type { ActionsMenuToggleEventDetail, ChatInputActionItemClickEventDetail, ChatInputModelOptionsEventDetail, ChatInputSelectableModel, MessageChangeEventDetail, SendEventDetail } from '../WppChatInput/types.js';
import type { FileUploadEventDetail } from '../WppFileUpload/types.js';
import type { ActionButtonData } from '../WppFloatingToolbar/types.js';
export type MessageRole = 'user' | 'assistant';
export type MessageStatus = 'loading' | 'streaming' | 'complete';
export type ActionButtonDataConfig = Partial<ActionButtonData> & {
    /** Tooltip text and accessible label for the button. */
    label?: string;
    /**
     * Renders the button in its active (toggled-on) state, e.g. a pinned response. Leave it
     * undefined and the action is UNCONTROLLED — the component tracks the toggle itself, so a pin
     * flips with no wiring. Set it and you own the state.
     */
    isActive?: boolean;
    /** Icon rendered while `isActive` is `true`. Falls back to `icon`. */
    activeIcon?: `wpp-icon-${string}`;
    /** Tooltip text and accessible label used while `isActive` is `true`. Falls back to `label`. */
    activeLabel?: string;
};
export type ChatAttachment = {
    name: string;
    url: string;
    type: string;
    size?: number;
    fileItemProps?: any;
};
export type ChatInputConfig = Partial<Components.WppChatInput>;
export type ChatMessage = {
    id: string;
    role: MessageRole;
    content: string;
    status?: MessageStatus;
    attachments?: ChatAttachment[];
    actionButtonsConfig?: ActionButtonDataConfig[];
    /**
     * Token count for this response, already formatted for display (e.g. `'30,000'`). The footer tag is
     * rendered only when this is a non-empty string, so omit it for the Auto/Premium model options.
     */
    tokenCount?: string;
    /** Icon rendered beside `tokenCount`. Defaults to `wpp-icon-premium`. */
    tokenCountIcon?: `wpp-icon-${string}`;
    /** Partial translation overrides for the message's footer, merged over the English defaults. */
    locales?: Partial<ChatMessageLocales>;
};
/** The props of `wpp-chat`, all optional — published as `JSX.WppChat`. */
interface WppChatOwnProps {
    /**
     * The chat input's props (`WppChatInput`): its size, models, actions, files, `isGenerating` ...
     * Its events reach the app as this component's own (`onWppSend` ...), not through this config.
     */
    chatInputConfig?: ChatInputConfig;
    /**
     * The texts of every message from `messages` (Quote, Copy, Pin, the token count's label, and this
     * library's additions: each message's name, 'You' or 'Assistant', and the image download button's),
     * over the English defaults; a message's own `locales` replaces them for that message.
     */
    locales?: Partial<ChatMessageLocales>;
    /**
     * The messages, oldest first, each a `WppChatMessage`: a request (`role: 'user'`) or a
     * response (`'assistant'`) with its content, status, files, footer actions and token count. A new
     * list scrolls the conversation to its end. Messages composed in the default slot follow these.
     */
    messages?: ChatMessage[];
    /**
     * Emitted when an entry inside the consolidated actions menu is clicked. The detail is the originating `ChatInputAction` object.
     */
    onWppActionsMenuItemClick?: (event: WppChatCustomEvent<ChatInputActionItemClickEventDetail>) => void;
    /**
     * Emitted when the consolidated actions menu (the `wpp-icon-plus` dropdown configured via `chatInputConfig.actions`) opens or closes.
     */
    onWppActionsMenuToggle?: (event: WppChatCustomEvent<ActionsMenuToggleEventDetail>) => void;
    /**
     * Emitted when the value of the input changes.
     */
    onWppChange?: (event: WppChatCustomEvent<FileUploadEventDetail>) => void;
    /**
     * Emitted when a footer action (Quote / Copy / Pin, or a custom one) is clicked on a message this component renders from its `messages` prop. Re-emitted from `wpp-chat-message`, whose own event does not bubble, so the declarative `[messages]` path can reach it.
     */
    onWppMessageActionClick?: (event: WppChatCustomEvent<ChatMessageActionClickDetail>) => void;
    /**
     * Emitted when the message in the input message changes.
     */
    onWppMessageChanged?: (event: WppChatCustomEvent<MessageChangeEventDetail>) => void;
    /**
     * Re-emitted from the chat input: the "Select model or agent" action, shown when `chatInputConfig.modelOptions` is empty.
     */
    onWppModelBrowse?: (event: WppChatCustomEvent<void>) => void;
    /**
     * Re-emitted from the chat input: the model picked from its selector.
     */
    onWppModelSelect?: (event: WppChatCustomEvent<ChatInputSelectableModel>) => void;
    /**
     * Re-emitted from the chat input: a reasoning level was picked. The detail carries the resulting state of the whole selection.
     */
    onWppReasoningSelect?: (event: WppChatCustomEvent<ChatInputModelOptionsEventDetail>) => void;
    /**
     * Emitted when the user clicks the "Send" button.
     */
    onWppSend?: (event: WppChatCustomEvent<SendEventDetail>) => void;
    /**
     * Emitted when the user clicks the "Stop" button while an AI response is generating.
     */
    onWppStop?: (event: WppChatCustomEvent<void>) => void;
    /**
     * Re-emitted from the chat input: a verbosity level was picked, with the same payload as `wppReasoningSelect`.
     */
    onWppVerbositySelect?: (event: WppChatCustomEvent<ChatInputModelOptionsEventDetail>) => void;
}
/**
 * The component's props: its own props (`JSX.WppChat`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppChatProps extends WppChatOwnProps, Omit<WppBaseProps<HTMLWppChatElement>, keyof WppChatOwnProps> {
}
/** The own props as the element exposes them (`Components.WppChat`). */
interface WppChatElementProps {
    /**
     * Defines the configuration for the chat input.
     */
    chatInputConfig: ChatInputConfig;
    /**
     * Partial translation overrides applied to every message's footer. A message can override this for itself via `ChatMessage.locales`.
     */
    locales?: Partial<ChatMessageLocales>;
    /**
     * Defines the list of messages in the conversation.
     */
    messages: ChatMessage[];
}
/** The component's ref methods. */
interface WppChatMethods {
    /**
     * Appends a chunk of text to the last message.
     */
    appendChunk(chunk: string): Promise<void>;
    /**
     * Completes the stream for the last message.
     */
    completeStream(): Promise<void>;
    /**
     * Scrolls the conversation to the bottom. Use this when composing messages via the slot — the component does not auto-scroll on slot changes.
     */
    scrollToBottom(): Promise<void>;
    /**
     * Sets the status of the last message.
     */
    setStatus(status: MessageStatus): Promise<void>;
}
/** The event an `onWpp*` prop of `WppChat` receives: its `detail`, dispatched on the element. */
export interface WppChatCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppChatElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppChat`, this library's `JSX.WppChat` (`docs/api/README.md` §1). */
        interface WppChat extends WppChatOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppChat`); `HTMLWppChatElement` extends it. */
        interface WppChat extends Readonly<WppChatElementProps>, WppChatMethods {
        }
    }
}
declare global {
    /** What a `WppChat` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppChatElement extends WppElement<Components.WppChat> {
    }
}
export {};
