/**
 * The public types of `wpp-floating-toolbar` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
type ActionButtonBase = Partial<Pick<Components.WppActionButton, 'disabled' | 'loading' | 'autoFocus' | 'name' | 'form' | 'type' | 'value' | 'ariaProps'>> & {
    id?: string;
    onClick?: () => void;
    /** Text shown on hover and on keyboard focus. Icon-only actions need it to be readable by sight. */
    tooltip?: string;
};
/**
 * An action needs an `icon`, a text `label`, or both. A text-only action should still get an
 * accessible name through `ariaProps.label` when its visible text isn't a full description.
 */
export type ActionButtonData = ActionButtonBase & ({
    icon: `wpp-icon-${string}`;
    label?: string;
} | {
    icon?: undefined;
    label: string;
});
/** The props of `wpp-floating-toolbar`, all optional — published as `JSX.WppFloatingToolbar`. */
interface WppFloatingToolbarOwnProps {
    /**
     * The buttons, in order, 1 to 7: each a secondary `WppActionButton` showing the icon its `icon` tag
     * names (`wpp-icon-add`), its `label` as text, or both - a 32 x 32 px icon-only button with an icon
     * alone. `tooltip` shows its text on hover and on keyboard focus: give one to an icon-only button,
     * so sighted users can read its name too. The other fields (`disabled`, `ariaProps` ...) go to the
     * button, `id` to its root (`#zoom-level` styles that one button), and `onClick` is called when it
     * is clicked. An item with neither an icon nor a label is left out, with an error; past 7, the rest
     * are dropped, with an error. The keyboard's place stays on the same button when the config
     * changes (matched by `id` when every button has one, else by position); when that button becomes
     * disabled while focused, focus moves to the nearest enabled one, the previous first.
     */
    actionButtonsConfig?: ActionButtonData[];
    /**
     * Names the toolbar: `label` becomes its `aria-label`, `labelledby` its `aria-labelledby`. No other
     * key is used - name each button through its own `ariaProps` in `actionButtonsConfig`.
     */
    ariaProps?: AriaProps;
    /**
     * `horizontal`: the buttons in a row, 8 px apart, on a white surface with 4 px padding, 8 px
     * corners and a small shadow; the Left and Right arrow keys move between them. `vertical`: the
     * same in a column, moved through with the Up and Down arrow keys.
     */
    orientation?: 'horizontal' | 'vertical';
    /**
     * Keeps the last clicked button selected: a light brand fill and a brand-colour icon. It is tracked
     * by `id` when every button has one, otherwise by its position. Off: clicking selects nothing.
     */
    selectable?: boolean;
}
/**
 * The component's props: its own props (`JSX.WppFloatingToolbar`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppFloatingToolbarProps extends WppFloatingToolbarOwnProps, Omit<WppBaseProps<HTMLWppFloatingToolbarElement>, keyof WppFloatingToolbarOwnProps> {
}
/** The own props as the element exposes them (`Components.WppFloatingToolbar`). */
interface WppFloatingToolbarElementProps {
    /**
     * Defines the action buttons configuration.
     * Must contain between 1 and 7 items. Each item needs an `icon`, a text `label`, or both.
     * When the focused action becomes disabled, focus moves to the nearest enabled action. If none is left
     * enabled, the toolbar can't hold focus and the browser moves it to the page, so move it somewhere useful
     * yourself (for example to the content the toolbar controls).
     */
    actionButtonsConfig: ActionButtonData[];
    /**
     * Contains the floating toolbar `aria-` props.
     */
    ariaProps: AriaProps;
    /**
     * Defines the orientation of the floating toolbar.
     */
    orientation: 'horizontal' | 'vertical';
    /**
     * Defines whether the buttons will have a "selected" state after being clicked.
     */
    selectable: boolean;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppFloatingToolbar` (`JSX.WppFloatingToolbar`, `docs/api/README.md` §1). */
        interface WppFloatingToolbar extends WppFloatingToolbarOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppFloatingToolbar`); `HTMLWppFloatingToolbarElement` extends it. */
        interface WppFloatingToolbar extends Readonly<WppFloatingToolbarElementProps> {
        }
    }
}
declare global {
    /** What a `WppFloatingToolbar` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppFloatingToolbarElement extends WppElement<Components.WppFloatingToolbar> {
    }
}
export {};
