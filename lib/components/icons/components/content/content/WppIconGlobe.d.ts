import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconGlobe extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconGlobe extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconGlobe` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconGlobeElement extends WppElement<Components.WppIconGlobe> {
    }
}
/**
 * WppIconGlobe — Globe / World / Language / Website icon.
 *
 * Figma: node 15501:895 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconGlobe: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconGlobeElement> & import("react").RefAttributes<HTMLWppIconGlobeElement>>;
export default WppIconGlobe;
