/**
 * The public types of `wpp-typography` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
/**
 * The text styles of Foundations 2.0 (Figma "[DS] Foundations" → Typography), named `{role}-{size}-{weight}`:
 * display (5xl, 4xl), heading (3xl, 2xl, xl) and body (lg, md, sm, xs: base, accent, strong; 2xs: base).
 */
export type TypographyStyle = 'display-5xl-base' | 'display-4xl-base' | 'heading-3xl-base' | 'heading-2xl-base' | 'heading-xl-base' | 'body-lg-base' | 'body-lg-accent' | 'body-lg-strong' | 'body-md-base' | 'body-md-accent' | 'body-md-strong' | 'body-sm-base' | 'body-sm-accent' | 'body-sm-strong' | 'body-xs-base' | 'body-xs-accent' | 'body-xs-strong' | 'body-2xs-base';
/** Every value the typography `type` accepts: the theme's text styles (older type names, such as `s-strong`, are not accepted). */
export type TypographyType = TypographyStyle;
export type Color = `var(--wpp-${string})`;
/** The props of `wpp-typography`, all optional — published as `JSX.WppTypography`. */
interface WppTypographyOwnProps {
    /**
     * Text colour — must be a `var(--wpp-*)` expression, e.g. `var(--wpp-color-foreground-brand)`.
     * @default 'var(--wpp-color-foreground-primary)'
     */
    color?: Color;
    /**
     * The HTML element the text renders in: `span`, `p` or `h1`–`h6`. It changes the meaning only, never
     * the look — choose it by the document outline and set the look with `type`.
     * @default 'span'
     */
    tag?: 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
    /**
     * The whole text style — font family, size, weight, line height and letter spacing: a theme style,
     * `{role}-{size}-{weight}` - the role `display`, `heading` or `body`, the size step (`5xl` largest … `2xs`
     * smallest), the weight `base`, `accent` or `strong`. `body-2xs-base` is uppercase.
     * @default 'body-md-base'
     */
    type?: TypographyType;
}
/**
 * The component's props: its own props (`JSX.WppTypography`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppTypographyProps extends WppTypographyOwnProps, Omit<WppBaseProps<HTMLWppTypographyElement>, keyof WppTypographyOwnProps> {
}
/** The own props as the element exposes them (`Components.WppTypography`). */
interface WppTypographyElementProps {
    /**
     * Defines the text color.
     */
    color: Color;
    /**
     * Defines the typography semantic tag.
     */
    tag: 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
    /**
     * Defines the typography style: a Foundations 2.0 text style, named `{role}-{size}-{weight}` (`display-5xl-base`, `heading-xl-base`, `body-sm-base`, `body-sm-accent`, `body-sm-strong`, `body-2xs-base`, …).
     */
    type: TypographyType;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppTypography` (`JSX.WppTypography`, `docs/api/README.md` §1). */
        interface WppTypography extends WppTypographyOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppTypography`); `HTMLWppTypographyElement` extends it. */
        interface WppTypography extends Readonly<WppTypographyElementProps> {
        }
    }
}
declare global {
    /** What a `WppTypography` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppTypographyElement extends WppElement<Components.WppTypography> {
    }
}
export {};
