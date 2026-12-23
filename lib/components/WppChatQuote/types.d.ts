/**
 * The public types of `wpp-chat-quote` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export type ChatQuoteType = 'file' | 'text';
export type ChatQuoteLines = 1 | 2;
export interface ChatQuoteLocales {
    removeLabel: string;
}
/** The props of `wpp-chat-quote`, all optional — published as `JSX.WppChatQuote`. */
interface WppChatQuoteOwnProps {
    /**
     * The extension that picks the thumbnail's icon when there is no `src` (`.pdf`, `.png` ...), in
     * any case, with or without its dot; without it, the extension of `name` picks it. File type only.
     */
    fileExtension?: string;
    /**
     * The file's type, under its name in `--wpp-color-foreground-secondary` body-xs-base (`PNG image`); the
     * two lines then sit at the top of the thumbnail. Without it, the name is centred beside the thumbnail.
     * File type only.
     */
    fileType?: string;
    /**
     * How many lines of `text` show before it is cut with an ellipsis: `2` (Figma's Text two lines) or
     * `1` (Text one line). Text type only.
     */
    lines?: ChatQuoteLines;
    /**
     * The close icon's accessible name, `removeLabel`, in your app's language (default "Remove
     * reference"). It shows nowhere on screen.
     */
    locales?: Partial<ChatQuoteLocales>;
    /**
     * The file's name, in `--wpp-color-foreground-primary` body-xs-accent on one line, cut with an ellipsis
     * when it does not fit - then shown whole in a tooltip on hover or keyboard focus. File type only.
     */
    name?: string;
    /**
     * Fires when the close icon is clicked, or Enter or Space is pressed on it. The reference stays
     * until you remove it.
     */
    onWppClose?: (event: WppChatQuoteCustomEvent<void>) => void;
    /**
     * Shows the close icon at the end of the row, 12 px after the content. `false` removes it, and the
     * content fills the row.
     */
    removable?: boolean;
    /**
     * A picture of the file (its URL), filling the 40 x 40 px thumbnail with `--wpp-radius-md` corners. Without it,
     * the thumbnail shows a 24 px icon of the file's kind on `--wpp-color-dataviz-cat-10-subtle`. File type only.
     */
    src?: string;
    /**
     * The quoted text, in `--wpp-color-foreground-secondary` body-xs-base, cut with an ellipsis after `lines`
     * lines - then shown whole in a tooltip on hover or keyboard focus. Text type only.
     */
    text?: string;
    /**
     * `file`: a 40 px thumbnail with the file's name and type beside it, a square block line. `text`: a snippet
     * of text, the block line's corners rounded 4 px. Both up to 476 px wide with 12 px corners, on
     * `--wpp-color-background-page`, with a `--wpp-color-background-brand` block line on the left.
     */
    type?: ChatQuoteType;
}
/**
 * The component's props: its own props (`JSX.WppChatQuote`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppChatQuoteProps extends WppChatQuoteOwnProps, Omit<WppBaseProps<HTMLWppChatQuoteElement>, keyof WppChatQuoteOwnProps> {
}
/** The own props as the element exposes them (`Components.WppChatQuote`). */
interface WppChatQuoteElementProps {
    /**
     * File extension used to pick the fallback icon, e.g. ".png" (file type).
     */
    fileExtension: string;
    /**
     * Type label shown as the subtitle, e.g. "PNG image" (file type).
     */
    fileType: string;
    /**
     * Number of lines before the text is truncated with an ellipsis (text type).
     */
    lines: ChatQuoteLines;
    /**
     * Localisation strings.
     */
    locales: Partial<ChatQuoteLocales>;
    /**
     * File name shown as the title (file type).
     */
    name: string;
    /**
     * Whether the reference can be removed.
     */
    removable: boolean;
    /**
     * Thumbnail image url. When omitted, a file-type icon is shown (file type).
     */
    src: string;
    /**
     * Text content (text type).
     */
    text: string;
    /**
     * Reference type: a file card (thumbnail + name + type) or a text snippet.
     */
    type: ChatQuoteType;
}
/** The event an `onWpp*` prop of `WppChatQuote` receives: its `detail`, dispatched on the element. */
export interface WppChatQuoteCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppChatQuoteElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppChatQuote`, in this library's `JSX` namespace (`docs/api/README.md` §1). */
        interface WppChatQuote extends WppChatQuoteOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppChatQuote`); `HTMLWppChatQuoteElement` extends it. */
        interface WppChatQuote extends Readonly<WppChatQuoteElementProps> {
        }
    }
}
declare global {
    /** What a `WppChatQuote` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppChatQuoteElement extends WppElement<Components.WppChatQuote> {
    }
}
export {};
