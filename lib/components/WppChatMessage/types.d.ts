/**
 * The public types of `wpp-chat-message` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { ActionButtonDataConfig, ChatAttachment, MessageRole, MessageStatus } from '../WppChat/types.js';
export type ChatImageData = {
    href: string;
    alt: string;
    linkHref?: string;
};
export type ChatImageGroupToken = {
    type: 'image_group';
    raw: string;
    images: ChatImageData[];
};
/**
 * Translatable strings rendered by `wpp-chat-message`. Every key is optional on the
 * `locales` prop — provided values are deep-merged over `LOCALES_DEFAULTS`.
 */
export interface ChatMessageLocales {
    /** Tooltip and accessible label for the quote action. */
    quoteAction: string;
    /** Tooltip and accessible label for the copy action in its idle state. */
    copyAction: string;
    /** Tooltip, accessible label and live-region announcement shown while the copy confirmation is visible. */
    copiedAction: string;
    /** Tooltip and accessible label for the pin action while the message is not pinned. */
    pinAction: string;
    /** Tooltip and accessible label for the pin action while the message is pinned. */
    unpinAction: string;
    /** Visually hidden label read before the token count, so the figure is not announced bare. */
    tokenCountLabel: string;
    /** The name of the user's message, read when a screen reader enters it. */
    userMessageLabel?: string;
    /** The name of an assistant message, read when a screen reader enters it. */
    assistantMessageLabel?: string;
    /** The accessible name and tooltip of the download button over an image in an assistant message. */
    downloadImageAction?: string;
}
/**
 * Payload of the `wppMessageActionClick` event.
 *
 * Declared as a named interface, so an app can import it for its handlers.
 */
export interface ChatMessageActionClickDetail {
    /** The merged config of the action that was clicked, including its `id`. */
    action: ChatMessageAction;
    /**
     * The message's resolved text at the moment of the click.
     *
     * Supplied because the component is the only holder of the final text once a response has been
     * streamed in via `appendChunk`/`completeStream` — a consumer's own copy of `content` is still
     * the empty string it started with, so quoting from it would yield nothing.
     */
    content: string;
}
/**
 * A footer action as the component renders it: the built-in default merged with any
 * dev-supplied override of the same `id`.
 */
export interface ChatMessageAction {
    /**
     * Stable identifier of the action — `quote`, `copy` and `pin` for the built-in defaults. This is
     * the key a dev-supplied override is merged on, so it is what makes config order irrelevant.
     */
    id?: string;
    /** Icon rendered in the button's idle state. */
    icon?: `wpp-icon-${string}`;
    /** Tooltip and accessible label for the idle state. */
    label?: string;
    /**
     * Whether the action is toggled on. Leave it undefined and the action is UNCONTROLLED — the
     * component tracks the toggle itself, so a pin flips with no wiring. Set it and the action is
     * controlled: the component renders exactly what you pass and you own the state.
     */
    isActive?: boolean;
    /** Icon rendered while `isActive` is `true`. */
    activeIcon?: `wpp-icon-${string}`;
    /** Tooltip and accessible label used while `isActive` is `true`. */
    activeLabel?: string;
    /** Handler supplied by the dev for this action, invoked alongside `wppMessageActionClick`. */
    onClick?: () => void;
    /** Disables the button. Forwarded to `wpp-action-button`. */
    disabled?: boolean;
    /** Puts the button in its loading state. Forwarded to `wpp-action-button`. */
    loading?: boolean;
    /** Extra `aria-` props, merged over the label and toggle state the component derives. */
    ariaProps?: AriaProps;
}
/** The props of `wpp-chat-message`, all optional — published as `JSX.WppChatMessage`. */
interface WppChatMessageOwnProps {
    /**
     * The footer's actions (an assistant's complete message): Quote, Copy and Pin unless changed. A config
     * with a default's `id` (`quote`, `copy`, `pin`) changes that action - its icon, label, `onClick`,
     * `isActive` for a controlled Pin; one without an `id` changes the default at its place; any other is
     * added after them, with its own `icon`.
     */
    actionButtonsConfig?: ActionButtonDataConfig[];
    /**
     * Files sent with the message, as chat file cards (224 to 256 px wide, two a row) below its text, on
     * the sender's side.
     */
    attachments?: ChatAttachment[];
    /**
     * The message's text, Markdown: paragraphs, headings, bold, italic, strikethrough, links, lists and
     * task lists, tables, quotes, code and images. Raw HTML in it is not drawn.
     */
    content?: string;
    /**
     * The footer's names, read by screen readers and shown in the tooltips: `quoteAction` (default
     * 'Reply'), `copyAction` ('Copy', also a code block's copy button), `copiedAction` ('Copied', after a
     * copy), `pinAction` ('Pin'),
     * `unpinAction` ('Unpin') and `tokenCountLabel` ('Token usage', read before the count); and this
     * library's additions: the message's name, `userMessageLabel` ('You') or `assistantMessageLabel`
     * ('Assistant'), and `downloadImageAction` ('Download image'), the name of the button over a
     * response's image.
     */
    locales?: Partial<ChatMessageLocales>;
    /**
     * A footer action clicked (the token count too, `id` `tokenCount`). `detail`: the action, a toggle's
     * `isActive` the state it ends in, and `content`, the message's text, streamed in or not.
     */
    onWppMessageActionClick?: (event: WppChatMessageCustomEvent<ChatMessageActionClickDetail>) => void;
    /**
     * Who sent the message: `user` (default), a white bubble on the right, or `assistant`, the text in
     * full width with the footer below it. Not an ARIA role: the element is a `group`.
     */
    role?: MessageRole;
    /**
     * `complete` (default) draws the text as Markdown with the footer; `streaming` draws what
     * `appendChunk` adds, block by block, with a blinking cursor, and no footer until it completes;
     * `loading` draws no text and no footer.
     */
    status?: MessageStatus;
    /**
     * The response's token count, as shown (`'30,000'`), at the footer's end with `tokenCountIcon`; a
     * button read as "Token usage 30,000". Empty or unset: none.
     */
    tokenCount?: string;
    /**
     * The icon before `tokenCount`, by its tag name (default `wpp-icon-premium`), in `--wpp-color-foreground-primary`.
     */
    tokenCountIcon?: `wpp-icon-${string}`;
}
/**
 * The component's props: its own props (`JSX.WppChatMessage`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppChatMessageProps extends WppChatMessageOwnProps, Omit<WppBaseProps<HTMLWppChatMessageElement>, keyof WppChatMessageOwnProps> {
}
/** The own props as the element exposes them (`Components.WppChatMessage`). */
interface WppChatMessageElementProps {
    /**
     * Defines the action buttons configuration.
     */
    actionButtonsConfig: ActionButtonDataConfig[];
    /**
     * Defines the attachments for the message.
     */
    attachments: ChatAttachment[];
    /**
     * Defines the content of the message.
     */
    content: string;
    /**
     * Partial translation overrides for the footer, deep-merged over the English defaults.
     */
    locales?: Partial<ChatMessageLocales>;
    /**
     * Defines the role of the message.  Write-only in practice: `role` collides with the global ARIA attribute of the same name, and "user"/"assistant" are not valid ARIA roles, so the component parks a valid role on the host and tracks the message role internally. Reading `el.role` back therefore returns the parked ARIA role, not the message role — set it, don't read it.
     */
    role: MessageRole;
    /**
     * Defines the status of the message.
     */
    status: MessageStatus;
    /**
     * Token count for this response, already formatted for display (e.g. `'30,000'`). The footer tag is rendered only when this is a non-empty string, so omit it for the Auto/Premium model options.
     */
    tokenCount?: string;
    /**
     * Icon rendered beside `tokenCount`.
     */
    tokenCountIcon: `wpp-icon-${string}`;
}
/** The component's ref methods. */
interface WppChatMessageMethods {
    appendChunk(chunk: string): Promise<void>;
    completeStream(): Promise<void>;
    setStatus(status: MessageStatus): Promise<void>;
}
/** The event an `onWpp*` prop of `WppChatMessage` receives: its `detail`, dispatched on the element. */
export interface WppChatMessageCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppChatMessageElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppChatMessage`, this library's `JSX.WppChatMessage` (`docs/api/README.md` §1). */
        interface WppChatMessage extends WppChatMessageOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppChatMessage`); `HTMLWppChatMessageElement` extends it. */
        interface WppChatMessage extends Readonly<WppChatMessageElementProps>, WppChatMessageMethods {
        }
    }
}
declare global {
    /** What a `WppChatMessage` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppChatMessageElement extends WppElement<Components.WppChatMessage> {
    }
}
export {};
