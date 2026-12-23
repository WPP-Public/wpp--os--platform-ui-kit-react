/**
 * The public types of `wpp-input-rich-text-common-styles` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
/** The props of `wpp-input-rich-text-common-styles`, all optional — published as `JSX.WppInputRichTextCommonStyles`. */
interface WppInputRichTextCommonStylesOwnProps {
}
/**
 * The component's props: its own props (`JSX.WppInputRichTextCommonStyles`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppInputRichTextCommonStylesProps extends WppInputRichTextCommonStylesOwnProps, Omit<WppBaseProps<HTMLWppInputRichTextCommonStylesElement>, keyof WppInputRichTextCommonStylesOwnProps> {
}
/** The own props as the element exposes them (`Components.WppInputRichTextCommonStyles`). */
interface WppInputRichTextCommonStylesElementProps {
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppInputRichTextCommonStyles` (`docs/api/README.md` §1). */
        interface WppInputRichTextCommonStyles extends WppInputRichTextCommonStylesOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppInputRichTextCommonStyles`); `HTMLWppInputRichTextCommonStylesElement` extends it. */
        interface WppInputRichTextCommonStyles extends Readonly<WppInputRichTextCommonStylesElementProps> {
        }
    }
}
declare global {
    /** What a `WppInputRichTextCommonStyles` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppInputRichTextCommonStylesElement extends WppElement<Components.WppInputRichTextCommonStyles> {
    }
}
export {};
