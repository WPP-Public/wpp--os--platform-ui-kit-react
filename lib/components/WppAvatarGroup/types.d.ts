/**
 * The public types of `wpp-avatar-group` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { DropdownConfig } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export interface AvatarState {
    name: string;
    src?: string;
    color?: string;
    icon?: string;
    interactable?: boolean;
}
export interface UserState {
    name: string;
    src?: string;
    color?: string;
}
export interface AvatarChangeEventDetail {
    value: HTMLWppAvatarElement;
}
export interface AvatarGroupChangeEventDetail {
    value: HTMLWppAvatarElement | HTMLWppListItemElement;
    avatarIndex: number;
    fromDropdown: boolean;
}
export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';
export type AvatarVariant = 'square' | 'circle';
export type AvatarGroupLocalesType = {
    moreAvatarsLabel: (count: number) => string;
};
/** The props of `wpp-avatar-group`, all optional — published as `JSX.WppAvatarGroup`. */
interface WppAvatarGroupOwnProps {
    /**
     * The avatars, in order: each `{ name, src?, color?, icon?, interactable? }`. One with no `src`,
     * `icon` or `color` takes the next of ten placeholder colours, in turn; one with an `icon` is a
     * rounded square. `interactable: false` makes it inert: no hover, no `onWppSelectItem`.
     */
    avatars?: AvatarState[];
    /**
     * The `tabindex` of every avatar in the row (not the `+N` one), with `withTooltip` too. `-1` takes them out of the tab
     * order, for a composite widget (a tree) that moves focus with the arrow keys.
     */
    avatarsIndex?: number;
    /**
     * tippy.js options for the `+N` avatar's menu (`https://atomiks.github.io/tippyjs/v6/all-props/`),
     * over the menu's own. Its `onShow` runs once the menu has focused its first name.
     */
    dropdownConfig?: DropdownConfig;
    /**
     * The +N avatar's name for screen readers, in your language, from the number of hidden avatars.
     * Default: `+${count} more list items with avatars`.
     */
    locales?: Partial<AvatarGroupLocalesType>;
    /**
     * How many avatars the row shows. The rest fold into a `+N` avatar (N hidden) that opens a 240 px
     * menu listing them by name.
     */
    maxAvatarsToDisplay?: number;
    /**
     * Fires when an interactable avatar is clicked (or Enter or Space is pressed on it), or a name in
     * the `+N` menu is chosen. `detail`: the avatar or menu item, its index in `avatars`, and
     * `fromDropdown`. Bubbles.
     */
    onWppSelectItem?: (event: WppAvatarGroupCustomEvent<AvatarGroupChangeEventDetail>) => void;
    /**
     * `xs`: 24 px avatars overlapping by 8 px. `sm`: 32 px avatars overlapping by 12 px.
     * Figma's size names; `s` is not accepted (`docs/api/README.md` §2.7).
     */
    size?: 'xs' | 'sm';
    /**
     * tippy.js options for each avatar's name tooltip (`withTooltip`); below the avatar by default.
     */
    tooltipConfig?: DropdownConfig;
    /**
     * `circle`: round avatars, for people. `square`: rounded squares - 4 px corners at `xs`, 6 px at
     * `s` - for companies and apps.
     */
    variant?: AvatarVariant;
    /**
     * Shows each avatar's full name in a tooltip on hover and keyboard focus. Not on avatars with an `icon`.
     */
    withTooltip?: boolean;
}
/**
 * The component's props: its own props (`JSX.WppAvatarGroup`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppAvatarGroupProps extends WppAvatarGroupOwnProps, Omit<WppBaseProps<HTMLWppAvatarGroupElement>, keyof WppAvatarGroupOwnProps> {
}
/** The own props as the element exposes them (`Components.WppAvatarGroup`). */
interface WppAvatarGroupElementProps {
    /**
     * Defines a list of avatars with specific attributes, such as name, src, color, icon, and so on: `avatars={[{name: '', src: ''}]}`. Avatars with an `icon` are rendered as rounded rectangles.
     */
    avatars: AvatarState[];
    /**
     * Sets the tabindex for all avatars in the group. Use -1 to remove from tab order when inside composite widgets like trees where arrow keys are used for navigation.
     */
    avatarsIndex: number;
    /**
     * Defines the dropdown configuration. Under the hood dropdown using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    dropdownConfig: DropdownConfig;
    /**
     * The +N avatar's name (this library's addition).
     */
    locales: Partial<AvatarGroupLocalesType>;
    /**
     * Defines how many avatars to show before `+x`, where `x` is the number of hidden avatars.
     */
    maxAvatarsToDisplay: number;
    /**
     * Defines the avatar size.
     */
    size: 'xs' | 'sm';
    /**
     * Defines the tooltip configuration. Under the hood tooltip using tippy.js, all information about this library and available props you can see via this link `https://atomiks.github.io/tippyjs/v6/all-props/`
     */
    tooltipConfig: DropdownConfig;
    /**
     * Defines the avatar variant.
     */
    variant: AvatarVariant;
    /**
     * If the avatar has a tooltip that displays the full name on hover.
     */
    withTooltip: boolean;
}
/** The event an `onWpp*` prop of `WppAvatarGroup` receives: its `detail`, dispatched on the element. */
export interface WppAvatarGroupCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppAvatarGroupElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppAvatarGroup`, this library's `JSX.WppAvatarGroup` (`docs/api/README.md` §1). */
        interface WppAvatarGroup extends WppAvatarGroupOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppAvatarGroup`); `HTMLWppAvatarGroupElement` extends it. */
        interface WppAvatarGroup extends Readonly<WppAvatarGroupElementProps> {
        }
    }
}
declare global {
    /** What a `WppAvatarGroup` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppAvatarGroupElement extends WppElement<Components.WppAvatarGroup> {
    }
}
export {};
