import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTrendAscend extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTrendAscend extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTrendAscend` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTrendAscendElement extends WppElement<Components.WppIconTrendAscend> {
    }
}
/**
 * WppIconTrendAscend — Type=Ascent icon (Figma Type=Ascent).
 *
 * Figma: node 15501:1572 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Arrows
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTrendAscend: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTrendAscendElement> & import("react").RefAttributes<HTMLWppIconTrendAscendElement>>;
export default WppIconTrendAscend;
