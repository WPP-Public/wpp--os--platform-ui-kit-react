/**
 * The public types of `wpp-spinner` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
/** The props of `wpp-spinner`, all optional — published as `JSX.WppSpinner`. */
interface WppSpinnerOwnProps {
    /**
     * Only `label` is used. Without it the spinner is decorative and hidden from screen readers;
     * with it, they announce the label, and again whenever it changes.
     */
    ariaProps?: AriaProps;
    /**
     * Colour of the arc — any CSS colour, but use a `var(--wpp-*)` token so it follows the theme. The
     * design's three: `var(--wpp-color-foreground-brand)` (the default), `var(--wpp-color-foreground-secondary)`, and
     * `var(--wpp-color-foreground-inverse)` on a dark background.
     */
    color?: string;
    /**
     * `sm`: a 20 × 20 px spinner with a 2 px stroke. `md`: 48 × 48 px with a 4 px stroke. `lg`: 80 ×
     * 80 px with a 6 px stroke.
     * Figma's names: `s`, `m` and `l` are not accepted (`docs/api/README.md` §2.7).
     */
    size?: 'sm' | 'md' | 'lg';
}
/**
 * The component's props: its own props (`JSX.WppSpinner`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppSpinnerProps extends WppSpinnerOwnProps, Omit<WppBaseProps<HTMLWppSpinnerElement>, keyof WppSpinnerOwnProps> {
}
/** The own props as the element exposes them (`Components.WppSpinner`). */
interface WppSpinnerElementProps {
    /**
     * Defines the spinner `aria-` props.
     */
    ariaProps?: AriaProps;
    /**
     * Defines the spinner color.
     */
    color: string;
    /**
     * Defines the spinner size.
     */
    size: 'sm' | 'md' | 'lg';
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppSpinner` (`JSX.WppSpinner`, `docs/api/README.md` §1). */
        interface WppSpinner extends WppSpinnerOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppSpinner`); `HTMLWppSpinnerElement` extends it. */
        interface WppSpinner extends Readonly<WppSpinnerElementProps> {
        }
    }
}
declare global {
    /** What a `WppSpinner` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppSpinnerElement extends WppElement<Components.WppSpinner> {
    }
}
export {};
