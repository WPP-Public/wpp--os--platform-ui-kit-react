/**
 * The public types of `wpp-input-rich-text-markdown` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
/** The props of `wpp-input-rich-text-markdown`, all optional — published as `JSX.WppInputRichTextMarkdown`. */
interface WppInputRichTextMarkdownOwnProps {
    /**
     * Editor value
     */
    value?: string;
}
/**
 * The component's props: its own props (`JSX.WppInputRichTextMarkdown`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppInputRichTextMarkdownProps extends WppInputRichTextMarkdownOwnProps, Omit<WppBaseProps<HTMLWppInputRichTextMarkdownElement>, keyof WppInputRichTextMarkdownOwnProps> {
}
/** The own props as the element exposes them (`Components.WppInputRichTextMarkdown`). */
interface WppInputRichTextMarkdownElementProps {
    /**
     * Editor value
     */
    value: string;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppInputRichTextMarkdown`, this library's `JSX.WppInputRichTextMarkdown` (`docs/api/README.md` §1). */
        interface WppInputRichTextMarkdown extends WppInputRichTextMarkdownOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppInputRichTextMarkdown`); `HTMLWppInputRichTextMarkdownElement` extends it. */
        interface WppInputRichTextMarkdown extends Readonly<WppInputRichTextMarkdownElementProps> {
        }
    }
}
declare global {
    /** What a `WppInputRichTextMarkdown` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppInputRichTextMarkdownElement extends WppElement<Components.WppInputRichTextMarkdown> {
    }
}
export {};
