/**
 * The public types of `wpp-banner` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps, BannerTypes } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export interface BannerChangeEventDetail {
    show: boolean;
}
export type BannerLocalesType = {
    close: string;
};
/** The props of `wpp-banner`, all optional — published as `JSX.WppBanner`. */
interface WppBannerOwnProps {
    /**
     * Only `label` is read: the banner's accessible name, `banner` when unset. The other keys do
     * nothing.
     */
    ariaProps?: AriaProps;
    /**
     * Adds a 32 x 32 px close button (a cross) after the actions - Secondary on a `warning` banner,
     * Inverted on an `information` one. Clicking it hides the banner and fires `onWppClose`.
     */
    closable?: boolean;
    /**
     * The texts it shows screen readers, for translation, each key optional: `close` names the close
     * button (default `'close banner'`). The banner's own name is `ariaProps.label`.
     */
    locales?: Partial<BannerLocalesType>;
    /**
     * Fires when the close button hides the banner, with `detail.show` false. Not when the app
     * changes `show`.
     */
    onWppClose?: (event: WppBannerCustomEvent<BannerChangeEventDetail>) => void;
    /**
     * The root's ARIA role. `alert`, the default, has screen readers announce the banner at once;
     * `status` lets them finish what they are reading first.
     */
    role?: string;
    /**
     * Shows the banner: it slides down in 0.5 s (at once under reduced motion). Hidden, it takes no
     * room, and screen readers and the Tab key skip it. The close button sets it to false.
     */
    show?: boolean;
    /**
     * `warning`: a yellow band (`--wpp-color-background-highlight`) with dark text and a warning icon
     * (`--wpp-color-foreground-static-dark`). `information`: a dark band (`--wpp-color-background-inverse`)
     * with light text and info icon (`--wpp-color-foreground-inverse`). Unset: no band and no icon.
     */
    type?: BannerTypes;
    /**
     * The root's `z-index`, stacking the sticky banner over the page as it scrolls. Default `1`
     * (`Z_INDEX.BANNER`).
     */
    zIndex?: number;
}
/**
 * The component's props: its own props (`JSX.WppBanner`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppBannerProps extends WppBannerOwnProps, Omit<WppBaseProps<HTMLWppBannerElement>, keyof WppBannerOwnProps> {
}
/** The own props as the element exposes them (`Components.WppBanner`). */
interface WppBannerElementProps {
    /**
     * Contains the button `aria-` props.
     */
    ariaProps: AriaProps;
    /**
     * If the banner can be closed.
     */
    closable: boolean;
    /**
     * The texts it shows screen readers.
     */
    locales: Partial<BannerLocalesType>;
    /**
     * Role of the banner component.
     */
    role: string;
    /**
     * If the banner is displayed.
     */
    show: boolean;
    /**
     * Defines the banner style based on the available types.
     */
    type: BannerTypes;
    /**
     * Defines the z-index of the WppBanner.
     */
    zIndex: number;
}
/** The event an `onWpp*` prop of `WppBanner` receives: its `detail`, dispatched on the element. */
export interface WppBannerCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppBannerElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppBanner`, this library's `JSX.WppBanner` (`docs/api/README.md` §1). */
        interface WppBanner extends WppBannerOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppBanner`); `HTMLWppBannerElement` extends it. */
        interface WppBanner extends Readonly<WppBannerElementProps> {
        }
    }
}
declare global {
    /** What a `WppBanner` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppBannerElement extends WppElement<Components.WppBanner> {
    }
}
export {};
