/**
 * The public types of `wpp-more-button` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export interface MoreButtonLocaleInterface {
    /**
     * Accessible name used when no `ariaProps.label` or `ariaProps.labelledby` is given. The button only shows an icon, so without it assistive tech has nothing to announce.
     */
    label: string;
}
/** The props of `wpp-more-button`, all optional — published as `JSX.WppMoreButton`. */
interface WppMoreButtonOwnProps {
    /**
     * ARIA attributes for the native button — each key becomes its `aria-*` attribute. `label`
     * names it (over `locales.label`), or `labelledby` with the ids of elements in your page. Add
     * `haspopup`, `expanded` and `controls` when it opens a menu.
     */
    ariaProps?: AriaProps;
    /**
     * Disables the button: it ignores clicks and keys and leaves the tab order, and the button fades
     * to `--wpp-opacity-40`. Wins over `loading` — the icon shows, not the spinner.
     */
    disabled?: boolean;
    /**
     * Replaces the icon with a small spinner and disables the button until it is turned off, so
     * the action cannot fire twice.
     */
    loading?: boolean;
    /**
     * The button's name when `ariaProps` gives none (`label`, default "More options"), for
     * translation: it shows only an icon.
     */
    locales?: Partial<MoreButtonLocaleInterface>;
    /**
     * The native button's `name` attribute, for identifying it in your own code. Not its
     * accessible name — use `ariaProps.label` for that.
     */
    name?: string;
    /**
     * `md`: a 40 × 40 px button with 8 px corners. `sm`: 32 × 32 px with 6 px corners. The 20 px
     * icon is the same in both.
     * Figma's names: `s` and `m` are not accepted (`docs/api/README.md` §2.7).
     */
    size?: 'sm' | 'md';
}
/**
 * The component's props: its own props (`JSX.WppMoreButton`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppMoreButtonProps extends WppMoreButtonOwnProps, Omit<WppBaseProps<HTMLWppMoreButtonElement>, keyof WppMoreButtonOwnProps> {
}
/** The own props as the element exposes them (`Components.WppMoreButton`). */
interface WppMoreButtonElementProps {
    /**
     * Contains the button `aria-` props.
     *
     * `labelledby` names elements in your own page: it reaches the native button as it is, so their
     * text becomes the button's name.
     */
    ariaProps: AriaProps;
    /**
     * If the button is disabled.
     */
    disabled: boolean;
    /**
     * If the component is in loading state.
     */
    loading: boolean;
    /**
     * Localised strings. `label` names the button when `ariaProps` provides no `label` and its `labelledby`
     * ids name nothing. Precedence: ariaProps > locales > defaults.
     */
    locales?: Partial<MoreButtonLocaleInterface>;
    /**
     * Defines the button name.
     */
    name?: string;
    /**
     * Indicates the size of the button. Different sizes have different paddings.
     */
    size: 'sm' | 'md';
}
/** The component's ref methods. */
interface WppMoreButtonMethods {
    /**
     * Method that sets focus on the native button.
     */
    setFocus(): Promise<void>;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppMoreButton` (`JSX.WppMoreButton`, `docs/api/README.md` §1). */
        interface WppMoreButton extends WppMoreButtonOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppMoreButton`); `HTMLWppMoreButtonElement` extends it. */
        interface WppMoreButton extends Readonly<WppMoreButtonElementProps>, WppMoreButtonMethods {
        }
    }
}
declare global {
    /** What a `WppMoreButton` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppMoreButtonElement extends WppElement<Components.WppMoreButton> {
    }
}
export {};
