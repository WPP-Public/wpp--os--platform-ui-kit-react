/**
 * The public types of `wpp-input-rich-text-icon-loader` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
/** The props of `wpp-input-rich-text-icon-loader`, all optional — published as `JSX.WppInputRichTextIconLoader`. */
interface WppInputRichTextIconLoaderOwnProps {
}
/**
 * The component's props: its own props (`JSX.WppInputRichTextIconLoader`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppInputRichTextIconLoaderProps extends WppInputRichTextIconLoaderOwnProps, Omit<WppBaseProps<HTMLWppInputRichTextIconLoaderElement>, keyof WppInputRichTextIconLoaderOwnProps> {
}
/** The own props as the element exposes them (`Components.WppInputRichTextIconLoader`). */
interface WppInputRichTextIconLoaderElementProps {
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppInputRichTextIconLoader` (`JSX.WppInputRichTextIconLoader`, `docs/api/README.md` §1). */
        interface WppInputRichTextIconLoader extends WppInputRichTextIconLoaderOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppInputRichTextIconLoader`); `HTMLWppInputRichTextIconLoaderElement` extends it. */
        interface WppInputRichTextIconLoader extends Readonly<WppInputRichTextIconLoaderElementProps> {
        }
    }
}
declare global {
    /** What a `WppInputRichTextIconLoader` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppInputRichTextIconLoaderElement extends WppElement<Components.WppInputRichTextIconLoader> {
    }
}
export {};
