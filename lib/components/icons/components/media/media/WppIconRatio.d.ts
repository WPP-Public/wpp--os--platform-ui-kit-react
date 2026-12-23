import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconRatio extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconRatio extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconRatio` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconRatioElement extends WppElement<Components.WppIconRatio> {
    }
}
/**
 * WppIconRatio — Ratio icon (Figma Ratio).
 *
 * Figma: node 15501:322 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconRatio: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconRatioElement> & import("react").RefAttributes<HTMLWppIconRatioElement>>;
export default WppIconRatio;
