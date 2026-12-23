/**
 * The public types of `wpp-chat-status` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
/** The props of `wpp-chat-status`, all optional — published as `JSX.WppChatStatus`. */
interface WppChatStatusOwnProps {
    /**
     * The text beside the spinner, read out to screen readers as it changes. English by default
     * (`Thinking...`): pass it already translated. A label longer than the row is cut with an ellipsis.
     */
    label?: string;
}
/**
 * The component's props: its own props (`JSX.WppChatStatus`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppChatStatusProps extends WppChatStatusOwnProps, Omit<WppBaseProps<HTMLWppChatStatusElement>, keyof WppChatStatusOwnProps> {
}
/** The own props as the element exposes them (`Components.WppChatStatus`). */
interface WppChatStatusElementProps {
    /**
     * Label shown next to the spinner while the assistant is processing. This is the localisation hook: pass an already-translated string.
     */
    label: string;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppChatStatus`, this library's `JSX.WppChatStatus` (`docs/api/README.md` §1). */
        interface WppChatStatus extends WppChatStatusOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppChatStatus`); `HTMLWppChatStatusElement` extends it. */
        interface WppChatStatus extends Readonly<WppChatStatusElementProps> {
        }
    }
}
declare global {
    /** What a `WppChatStatus` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppChatStatusElement extends WppElement<Components.WppChatStatus> {
    }
}
export {};
