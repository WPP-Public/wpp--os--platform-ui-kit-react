import type { WppBaseProps } from '../../../../../types/baseProps.js';
import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconSwatchOwnProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSwatch extends WppIconSwatchOwnProps {
        }
    }
    namespace Components {
        interface WppIconSwatch extends Readonly<Required<WppIconSwatchOwnProps>> {
        }
    }
}
declare global {
    /** What a `WppIconSwatch` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSwatchElement extends WppElement<Components.WppIconSwatch> {
    }
}
/**
 * WppIconSwatch — the checkerboard behind a colour swatch (the colour picker's), a 7 x 7 grid of
 * light-grey and white squares. Not a glyph: it takes only `size` (26 or 40 px), no `color`
 * (`docs/api/icons.md`, *Icons outside the shared contract*). Its <svg> is the published artwork, square for
 * square, with no role or `aria-hidden`, as released (a screen reader meets an unnamed image).
 *
 * No Figma design: the artwork is kept as published, a person's decision (2026-11-20).
 * Category: System
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSwatch: import("react").ForwardRefExoticComponent<WppIconSwatchOwnProps & Omit<WppBaseProps<HTMLWppIconSwatchElement>, "size"> & import("react").RefAttributes<HTMLWppIconSwatchElement>>;
export default WppIconSwatch;
