/**
 * The public types of `wpp-input-rich-text-html` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
/** The props of `wpp-input-rich-text-html`, all optional — published as `JSX.WppInputRichTextHtml`. */
interface WppInputRichTextHtmlOwnProps {
    /**
     * Editor value
     */
    value?: string;
}
/**
 * The component's props: its own props (`JSX.WppInputRichTextHtml`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppInputRichTextHtmlProps extends WppInputRichTextHtmlOwnProps, Omit<WppBaseProps<HTMLWppInputRichTextHtmlElement>, keyof WppInputRichTextHtmlOwnProps> {
}
/** The own props as the element exposes them (`Components.WppInputRichTextHtml`). */
interface WppInputRichTextHtmlElementProps {
    /**
     * Editor value
     */
    value: string;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppInputRichTextHtml` (`docs/api/README.md` §1). */
        interface WppInputRichTextHtml extends WppInputRichTextHtmlOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppInputRichTextHtml`); `HTMLWppInputRichTextHtmlElement` extends it. */
        interface WppInputRichTextHtml extends Readonly<WppInputRichTextHtmlElementProps> {
        }
    }
}
declare global {
    /** What a `WppInputRichTextHtml` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppInputRichTextHtmlElement extends WppElement<Components.WppInputRichTextHtml> {
    }
}
export {};
