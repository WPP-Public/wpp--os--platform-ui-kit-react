/**
 * The public types of `wpp-avatar` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps, DropdownConfig } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
import type { AvatarChangeEventDetail, AvatarSize, AvatarVariant } from '../WppAvatarGroup/types.js';
export type AvatarLocalesType = {
    imageAlt: (name: string) => string;
    tooltipLabel: (name: string) => string;
};
/** The props of `wpp-avatar`, all optional — published as `JSX.WppAvatar`. */
interface WppAvatarOwnProps {
    /**
     * Shows `+N` instead of the initial, on `--wpp-color-background-tertiary` with `--wpp-color-foreground-secondary`
     * text, for the avatars a group hides (lighter on hover, darker on press). A picture or an icon wins over it.
     */
    amountOfHiddenAvatars?: number;
    /**
     * ARIA attributes for the avatar - `label` names it for screen readers. Not used with a tooltip,
     * whose trigger carries the name (`locales.tooltipLabel`).
     */
    ariaProps?: AriaProps;
    /**
     * The fill behind the initial: a `--wpp-*` theme colour. Left out, one of the ten categorical
     * colours is picked at random when the avatar mounts - pass one for a stable colour.
     */
    color?: string;
    /**
     * An icon by its tag (`wpp-icon-search`), shown instead of the initial, `--wpp-color-foreground-secondary` on
     * `--wpp-color-dataviz-cat-10-subtle`, sized to the avatar. An icon avatar is always a rounded square, whatever
     * `variant` says.
     */
    icon?: string;
    /**
     * Makes it respond to the pointer: a lighter fill on hover, a pointer cursor, and `wppClick` on a
     * click or Enter / Space. Off, a click does nothing.
     */
    interactable?: boolean;
    /**
     * The texts the avatar gives screen readers, in your language: the picture's alternative text and
     * the tooltip trigger's name, each from `name`. Defaults: `${name} - avatar`, `User: ${name}`.
     */
    locales?: Partial<AvatarLocalesType>;
    /**
     * The person's name: its first letter is the initial shown without a picture, and the tooltip and
     * the picture's alternative text use it whole.
     */
    name?: string;
    /**
     * Emitted when the avatar item is clicked.
     */
    onWppClick?: (event: WppAvatarCustomEvent<AvatarChangeEventDetail>) => void;
    /**
     * The avatar's role for screen readers: `button` by default; `presentation` hides it from them.
     */
    role?: string;
    /**
     * `xs` 24, `sm` 32, `md` 40, `lg` 56, `xl` 72, `2xl` 120, `3xl` 176, `4xl` 240 px square, the
     * initial's type and the corners growing with it.
     * Figma's names: `s`, `m` and `l` are not accepted (`docs/api/README.md` §2.7).
     */
    size?: AvatarSize;
    /**
     * The picture's address. Shown filling the avatar; if it fails to load, the initial shows instead.
     */
    src?: string;
    /**
     * The tooltip's tippy.js options (`placement`, `delay` ...), with `withTooltip`. Default: below.
     */
    tooltipConfig?: DropdownConfig;
    /**
     * `circle`: round. `square`: a rounded square, its corners 4 px (`xs`) to 12 px (`2xl` and up).
     */
    variant?: AvatarVariant;
    /**
     * Shows the full `name` in a tooltip on hover and focus. Not for an icon avatar.
     */
    withTooltip?: boolean;
}
/** The `@internal` props: on the element, never in `JSX.WppAvatar` — for this library's own components to pass. */
interface WppAvatarInternalProps {
    /**
     * Indicates the avatar tab index.
     */
    index?: number;
}
/**
 * The component's props: its own props (`JSX.WppAvatar`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppAvatarProps extends WppAvatarOwnProps, WppAvatarInternalProps, Omit<WppBaseProps<HTMLWppAvatarElement>, keyof WppAvatarOwnProps | keyof WppAvatarInternalProps> {
}
/** The own props as the element exposes them (`Components.WppAvatar`). */
interface WppAvatarElementProps {
    /**
     * Defines and displays the number of hidden avatars.
     */
    amountOfHiddenAvatars?: number;
    /**
     * Contains the button `aria-` props.
     */
    ariaProps: AriaProps;
    /**
     * Defines the avatar background color.
     */
    color?: string;
    /**
     * Defines the avatar icon (e.g. `wpp-icon-premium`). Icon avatars are always rendered as a rounded rectangle (like logo avatars), regardless of the `variant` value.
     */
    icon?: string;
    /**
     * Indicates the avatar tab index.
     */
    index: number;
    /**
     * If `true`, the avatar is interactable (have hover effect).
     */
    interactable: boolean;
    /**
     * The texts the avatar gives screen readers (`locales`).
     */
    locales: Partial<AvatarLocalesType>;
    /**
     * Defines a username that is abbreviated if the image source is not provided.
     */
    name: string;
    /**
     * Role of the avatar component.
     */
    role: string;
    /**
     * Defines the avatar size.
     */
    size: AvatarSize;
    /**
     * Defines the avatar image path.
     */
    src?: string;
    /**
     * Defines the dropdown configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`.
     */
    tooltipConfig: DropdownConfig;
    /**
     * Defines the avatar type.
     */
    variant: AvatarVariant;
    /**
     * If the avatar has a tooltip that displays the full username on hover.
     */
    withTooltip: boolean;
}
/** The component's ref methods. */
interface WppAvatarMethods {
    /**
     * Method that sets focus on the avatar: its tooltip trigger when it has a tooltip, otherwise the host. The
     * keyboard focus ring shows unless `focusVisible` is false, which suits focus moved in response to a pointer press.
     */
    setFocus(options?: {
        focusVisible?: boolean;
    }): Promise<void>;
}
/** The event an `onWpp*` prop of `WppAvatar` receives: its `detail`, dispatched on the element. */
export interface WppAvatarCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppAvatarElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppAvatar`, this library's `JSX.WppAvatar` (`docs/api/README.md` §1). */
        interface WppAvatar extends WppAvatarOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppAvatar`); `HTMLWppAvatarElement` extends it. */
        interface WppAvatar extends Readonly<WppAvatarElementProps>, WppAvatarMethods {
        }
    }
}
declare global {
    /** What a `WppAvatar` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppAvatarElement extends WppElement<Components.WppAvatar> {
    }
}
export {};
