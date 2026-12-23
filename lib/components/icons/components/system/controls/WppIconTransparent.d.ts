import type { WppBaseProps } from '../../../../../types/baseProps.js';
import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTransparent {
        }
    }
    namespace Components {
        interface WppIconTransparent {
        }
    }
}
declare global {
    /** What a `WppIconTransparent` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTransparentElement extends WppElement<Components.WppIconTransparent> {
    }
}
/**
 * WppIconTransparent — the checkerboard that stands for transparency behind the opacity slider's
 * track: a 290 x 16 px strip of grey squares. Not a glyph: it takes no props
 * (`docs/api/icons.md`, *Icons outside the shared contract*). Its <svg> is the published artwork, square for square
 * and clip path included, with no role or `aria-hidden`, as released (a screen reader meets an unnamed image).
 *
 * No Figma design: the artwork is kept as published, a person's decision (2026-11-20).
 * Category: System
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTransparent: import("react").ForwardRefExoticComponent<WppBaseProps<HTMLWppIconTransparentElement> & import("react").RefAttributes<HTMLWppIconTransparentElement>>;
export default WppIconTransparent;
