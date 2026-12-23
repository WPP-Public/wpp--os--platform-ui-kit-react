/**
 * Shared types for WPP icon components.
 *
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 *
 * Two prop shapes live here:
 * - `IconProps`    — internal, consumed only by the `WppIcon` base wrapper.
 * - `WppIconProps` — public, the surface every concrete icon component exposes.
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { AnyElementRef } from '../../utils/useElementRef.js';
import type { ICONS_WITH_DIRECTION } from './consts.js';
/** Pixel dimension for the `sm` (small) icon size. */
export declare const ICON_SIZE_FOR_S: 16;
/** Pixel dimension for the `md` (medium) icon size. */
export declare const ICON_SIZE_FOR_M: 20;
/** Size variants for all WPP icons (Figma's names, §2.7). `sm` = 16px, `md` = 20px. */
export type WppIconSize = 'sm' | 'md';
/**
 * Props of the `WppIcon` base wrapper.
 *
 * **Internal — development only.** This type is deliberately NOT exported from
 * the library barrel (`src/index.ts`): it describes the plumbing each concrete
 * icon fills in for itself (`name`, viewBox geometry, `ariaLabel`), not the
 * surface consumers are meant to touch. Consumers use {@link WppIconProps}.
 *
 * `size` and `name` are required: every concrete icon resolves its own `size`
 * default and supplies its own `name`, so the wrapper never has to guess. The pass-throughs
 * (`WppBaseProps`) go on the root `<span>`, never on the `<svg>`.
 */
export interface IconProps<Element extends HTMLElement = HTMLElement> extends WppBaseProps<Element> {
    /** Overrides `size`. When only `width` is given, height matches it. */
    width?: number;
    /** Overrides `size` for height only. Does not affect width. */
    height?: number;
    /** Intrinsic coordinate system of the artwork. Defaults to 20. */
    initialViewBoxNumber?: typeof ICON_SIZE_FOR_S | typeof ICON_SIZE_FOR_M;
    /** `sm` = 16px, `md` = 20px. */
    size: WppIconSize;
    /**
     * Icon colour. Use **only** a `--wpp-*` CSS custom property from the theme
     * (`src/theme/wpp-theme.css`) — never a raw hex/rgb/named colour.
     *
     * @example color="var(--wpp-color-foreground-brand)"
     */
    color?: string;
    /** Icon identity, e.g. `wpp-icon-search`. Used as a CSS class and as `data-testid`. */
    name: string;
    /** Horizontal viewBox offset, paired with `initialViewBoxNumber`. */
    viewBoxX?: number;
    /** Vertical viewBox offset, paired with `initialViewBoxNumber`. */
    viewBoxY?: number;
    /** When present the icon becomes `role="img"`; when absent it is hidden from AT. */
    ariaLabel?: string;
    /** The icon's forwarded ref; `WppIcon` points it at its root `<span>`, shaped as `HTMLWppIcon<Name>Element`. */
    elementRef?: AnyElementRef;
    /** Read-only properties the element exposes beyond the four shared props: a direction icon's `{ direction }`. */
    elementProps?: Record<string, unknown>;
}
/**
 * The four props every icon takes of its own (`WppIconSearch`, `WppIconAdd`, …), all optional —
 * published per icon as `JSX.WppIcon<Name>`. Its identity and geometry are fixed by the
 * icon itself, so callers control appearance only. Shared by every icon file, so exported from this
 * module — never from the public barrel.
 */
export interface WppIconOwnProps {
    /** `sm` = 16px, `md` = 20px. Defaults to `'md'` (§2.7). */
    size?: WppIconSize;
    /** Overrides `size`. When only `width` is given, height matches it. */
    width?: number;
    /** Overrides `size` for height only. Does not affect width. */
    height?: number;
    /**
     * Icon colour. Use **only** a `--wpp-*` CSS custom property from the theme
     * (`src/theme/wpp-theme.css`) — never a raw hex/rgb/named colour.
     *
     * @example color="var(--wpp-color-foreground-brand)"
     */
    color?: string;
}
/**
 * Props of every concrete icon component: its own four ({@link WppIconOwnProps}) plus every HTML
 * attribute and DOM event handler (`WppBaseProps`), set on the icon's root `<span>`, and typed for the icon's element (`Element`, its global
 * `HTMLWppIcon<Name>Element`). All of it is forwarded to the `WppIcon` base wrapper.
 */
export interface WppIconProps<Element extends HTMLElement = HTMLElement> extends WppIconOwnProps, Omit<WppBaseProps<Element>, keyof WppIconOwnProps> {
}
/**
 * The own props of an icon with a `direction` prop: the shared four plus that icon's
 * `direction` union, read from its row in `ICONS_WITH_DIRECTION` (consts.ts) — its `JSX.WppIcon<Name>`.
 */
export interface WppIconWithDirectionOwnProps<IconName extends keyof typeof ICONS_WITH_DIRECTION> extends WppIconOwnProps {
    /** Which way the icon points; the values and default are the icon's row in `ICONS_WITH_DIRECTION`. */
    direction?: (typeof ICONS_WITH_DIRECTION)[IconName]['values'][number];
}
/**
 * Props of every icon with a `direction` prop. One generic type for all of them — an icon never
 * declares a props interface of its own.
 *
 * @example WppIconWithDirectionProps<'WppIconChevron', HTMLWppIconChevronElement> // direction?: 'up' | 'right' | 'down' | 'left'
 */
export interface WppIconWithDirectionProps<IconName extends keyof typeof ICONS_WITH_DIRECTION, Element extends HTMLElement = HTMLElement> extends WppIconWithDirectionOwnProps<IconName>, Omit<WppBaseProps<Element>, keyof WppIconWithDirectionOwnProps<IconName>> {
}
/**
 * What an icon's element has — its `Components.WppIcon<Name>` (`docs/api/icons.md`, *The element a
 * ref points to*): the four props, read-only, `size` and `color` always set, `width`/`height` only
 * when given. Each icon file's `Components` entry extends it.
 */
export type WppIconElementMembers = Readonly<Required<Pick<WppIconOwnProps, 'size' | 'color'>> & Pick<WppIconOwnProps, 'width' | 'height'>>;
/** {@link WppIconElementMembers} for an icon with a `direction` prop, which the element has too (always set). */
export type WppIconWithDirectionElementMembers<IconName extends keyof typeof ICONS_WITH_DIRECTION> = WppIconElementMembers & Readonly<Required<Pick<WppIconWithDirectionOwnProps<IconName>, 'direction'>>>;
/** Any icon's element (shared tests): `HTMLWppIcon<Name>Element` is `WppElement<Components.WppIcon<Name>>`. */
export type WppIconElement = WppElement<WppIconElementMembers>;
/** A table-sort state icon's own props (`JSX.WppIconTableSort<State>`): the four plus each arrow's colour. */
export interface WppIconTableSortOwnProps extends WppIconOwnProps {
    /** The up arrow's colour: a `--wpp-*` theme token. Defaults to the state's. */
    upArrowColor?: string;
    /** The down arrow's colour: a `--wpp-*` theme token. Defaults to the state's. */
    downArrowColor?: string;
}
/** A table-sort state icon's props: its own plus the pass-throughs. */
export interface WppIconTableSortProps<Element extends HTMLElement = HTMLElement> extends WppIconTableSortOwnProps, Omit<WppBaseProps<Element>, keyof WppIconTableSortOwnProps> {
}
/** A table-sort state icon's element: the shared members plus both arrow colours. */
export type WppIconTableSortElementMembers = WppIconElementMembers & Readonly<Required<Pick<WppIconTableSortOwnProps, 'upArrowColor' | 'downArrowColor'>>>;
/** A table column's sort direction, as `WppIconTableSortWrapper` takes it (public). */
export type SortDirection = 'none' | 'ascending' | 'descending';
/** The arrows' colours per direction and state that `WppIconTableSortWrapper` passes on. */
export interface WppIconTableSortColors {
    unsorted?: string;
    unsortedHover?: string;
    unsortedPressed?: string;
    ascendingUp?: string;
    ascendingDown?: string;
    ascendingDownHover?: string;
    ascendingDownPressed?: string;
    descendingUp?: string;
    descendingUpHover?: string;
    descendingUpPressed?: string;
    descendingDown?: string;
}
/** `WppIconTableSortWrapper`'s own props: no `color`, the arrows take theirs. */
export interface WppIconTableSortWrapperOwnProps {
    /** `sm` = 16px, `md` = 20px. Defaults to `'md'` (§2.7). */
    size?: WppIconSize;
    /** Overrides `size`. When only `width` is given, height matches it. */
    width?: number;
    /** Overrides `size` for height only. Does not affect width. */
    height?: number;
    /** The column's sort direction. Defaults to `'none'`. */
    direction?: SortDirection;
    /** Whether hovering and pressing change the arrows' colours. Defaults to `true`. */
    interactive?: boolean;
    /** The arrows' colours (`--wpp-*` tokens), each replacing its default: `unsorted*` both arrows, `ascending*` / `descending*` one. */
    colors?: WppIconTableSortColors;
    /** Draws the hover state, whatever the pointer does (when `interactive`). */
    isHovered?: boolean;
    /** Draws the pressed state, whatever the pointer does (when `interactive`). */
    isPressed?: boolean;
}
/** `WppIconTableSortWrapper`'s props: its own plus the pass-throughs. */
export interface WppIconTableSortWrapperProps<Element extends HTMLElement = HTMLElement> extends WppIconTableSortWrapperOwnProps, Omit<WppBaseProps<Element>, keyof WppIconTableSortWrapperOwnProps> {
}
/** `WppIconTableSortWrapper`'s element: `size`, `direction` and `interactive` always set. */
export type WppIconTableSortWrapperElementMembers = Readonly<Required<Pick<WppIconTableSortWrapperOwnProps, 'size' | 'direction' | 'interactive'>> & Pick<WppIconTableSortWrapperOwnProps, 'width' | 'height' | 'colors' | 'isHovered' | 'isPressed'>>;
/** `WppIconSwatch`'s one prop. */
export interface WppIconSwatchOwnProps {
    /** `sm` = 26px, `md` = 40px. Defaults to `'md'` (§2.7). */
    size?: WppIconSize;
}
