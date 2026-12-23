/**
 * The public types of `wpp-inline-message` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { DropdownConfig, MessageTypes } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export type InlineMessageLocalesType = {
    close: string;
};
export interface InlineMessageLinkEventDetail {
    /** The link's href, as written in the message. */
    path: string;
    /** The link's visible text. */
    label: string;
}
/** The props of `wpp-inline-message`, all optional — published as `JSX.WppInlineMessage`. */
interface WppInlineMessageOwnProps {
    /**
     * Size `l` only: the text of a secondary action button, shown before the close button. Clicking it
     * fires `onWppClickActionBtn`. Empty (the default): no action button.
     */
    actionBtnText?: string;
    /**
     * Size `l` only: hides the 32 x 32 px close button at the right. With no `actionBtnText` either,
     * the message has no actions at all.
     */
    hideCloseBtn?: boolean;
    /**
     * Texts the component shows itself. `close` is the close button's accessible name (default
     * 'Close inline message button').
     */
    locales?: Partial<InlineMessageLocalesType>;
    /**
     * The message text. Sizes `s` and `m` keep it on one line while `showTooltipFrom` is `'auto'`,
     * cutting it with an ellipsis where it does not fit.
     */
    message?: string;
    /**
     * With `withMarkdown`: whether a link in the message navigates as an `a` does. `false` (the
     * default, for client-side routing): a click does not navigate and fires `onWppClickLink`; `true`:
     * the browser follows the link.
     */
    nativeLink?: boolean;
    /**
     * Fires when the action button (size `l`) is clicked. Does not bubble.
     */
    onWppClickActionBtn?: (event: WppInlineMessageCustomEvent<void>) => void;
    /**
     * Fires when the close button (size `l`) is clicked, once the message has hidden itself. Does not
     * bubble.
     */
    onWppClickCloseBtn?: (event: WppInlineMessageCustomEvent<void>) => void;
    /**
     * Fires when a link in a `withMarkdown` message is clicked while `nativeLink` is `false`, with
     * `{ path, label }`: the link's href as written and its visible text. Does not bubble.
     */
    onWppClickLink?: (event: WppInlineMessageCustomEvent<InlineMessageLinkEventDetail>) => void;
    /**
     * `'auto'` (the default): the message is cut where its box ends - sizes `s` and `m` only; at
     * size `l` the message wraps onto as many lines as it needs and is never cut. A number: it is
     * cut after that many characters, followed by ' ...', at every size. Either way a cut message
     * becomes focusable and shows in full in a tooltip below it. Ignored for a `withMarkdown` message
     * with a link: it always wraps in full, as a cut-off link could not be reached.
     */
    showTooltipFrom?: number | 'auto';
    /**
     * `sm`: 12 px text on a 20 px line beside a 20 px icon, no background - for field validation. `md`:
     * a box 28 px high with 4 x 8 px padding, 6 px corners and a tinted background, 14 px text. `lg`: a
     * callout at least 376 px wide with 12 px padding (16 px on the left), an optional title, an action
     * button and a close button.
     * Figma's names: `s`, `m` and `l` are not accepted (`docs/api/README.md` §2.7).
     */
    size?: 'sm' | 'md' | 'lg';
    /**
     * Size `l` only: a bold title above the message, rendered as an `h4`. Empty (the default): no
     * title.
     */
    titleText?: string;
    /**
     * Options for the tooltip that shows a cut message, passed to tippy.js
     * (`https://atomiks.github.io/tippyjs/v6/all-props/`) over the default `placement: 'bottom'`.
     */
    tooltipConfig?: DropdownConfig;
    /**
     * The kind of message: its icon and colours. `error` red, `warning` orange, `success` green,
     * `information` grey. Unset: no icon and no background.
     */
    type?: MessageTypes;
    /**
     * If `true`, `message` is read as markdown and three formats are rendered: `**bold**`, `*italic*`
     * (or `_italic_`) and `[link text](url)`. Anything else (inline code, images, HTML, bare URLs)
     * shows as written. A link takes only `http:`, `https:`, `mailto:` and relative URLs; any other
     * shows as its text. For messages the app writes, not text that comes from users.
     */
    withMarkdown?: boolean;
}
/** The `@internal` props: on the element, never in `JSX.WppInlineMessage` — for this library's own components to pass. */
interface WppInlineMessageInternalProps {
    /**
     * If `true`, the inline message is rendered in a compact layout: reduced padding, full width, `xs-body` typography and a message clamped to a maximum of two lines, with the full message shown in a tooltip when truncated.
     */
    isCompact?: boolean;
}
/**
 * The component's props: its own props (`JSX.WppInlineMessage`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppInlineMessageProps extends WppInlineMessageOwnProps, WppInlineMessageInternalProps, Omit<WppBaseProps<HTMLWppInlineMessageElement>, keyof WppInlineMessageOwnProps | keyof WppInlineMessageInternalProps> {
}
/** The own props as the element exposes them (`Components.WppInlineMessage`). */
interface WppInlineMessageElementProps {
    /**
     * Defines the text of the action button. This prop is available only for inline-messages with size="lg".
     */
    actionBtnText: string;
    /**
     * If `true`, the close button on the right of the container for the inline-message with size='lg' will not be displayed.
     */
    hideCloseBtn: boolean;
    /**
     * If `true`, the inline message is rendered in a compact layout: reduced padding, full width, `xs-body` typography and a message clamped to a maximum of two lines, with the full message shown in a tooltip when truncated.
     */
    isCompact: boolean;
    /**
     * Defines the component locale types.
     */
    locales: Partial<InlineMessageLocalesType>;
    /**
     * Defines the inline message.
     */
    message: string;
    /**
     * If the links in a `withMarkdown` message behave as an `a` tag. If the app uses `client side render`, leave as `false` and navigate on `wppClickLink`, and if the app uses `server side render`, change to `true`.
     */
    nativeLink: boolean;
    /**
     * Controls message truncation behavior. When set to a number, limits visible characters to that value. When set to 'auto' (default), truncates based on input width. In both cases, full message appears in tooltip when truncated.
     */
    showTooltipFrom: number | 'auto';
    /**
     * Defines the inline message size.
     */
    size: 'sm' | 'md' | 'lg';
    /**
     * Defines the title of the component. This prop is available only for inline-messages with size="lg".
     */
    titleText: string;
    /**
     * Defines the dropdown configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    tooltipConfig: DropdownConfig;
    /**
     * Defines the inline message style based on the available types.
     */
    type: MessageTypes;
    /**
     * If `true`, `message` is read as markdown and three formats are rendered: `**bold**`, `*italic*` and `[link text](url)`. Anything else (inline code, images, HTML, bare URLs) is shown as written. Links only accept `http:`, `https:`, `mailto:` and relative URLs; any other link is shown as its text. A message that contains a link always wraps and is never cut short, whatever `showTooltipFrom` is. Use it for messages your app writes, not for text that comes from users.
     */
    withMarkdown: boolean;
}
/** The event an `onWpp*` prop of `WppInlineMessage` receives: its `detail`, dispatched on the element. */
export interface WppInlineMessageCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppInlineMessageElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppInlineMessage`, this library's `JSX.WppInlineMessage` (`docs/api/README.md` §1). */
        interface WppInlineMessage extends WppInlineMessageOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppInlineMessage`); `HTMLWppInlineMessageElement` extends it. */
        interface WppInlineMessage extends Readonly<WppInlineMessageElementProps> {
        }
    }
}
declare global {
    /** What a `WppInlineMessage` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppInlineMessageElement extends WppElement<Components.WppInlineMessage> {
    }
}
export {};
