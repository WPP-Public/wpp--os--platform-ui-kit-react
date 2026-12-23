import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconGps extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconGps extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconGps` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconGpsElement extends WppElement<Components.WppIconGps> {
    }
}
/**
 * WppIconGps — GPS icon (Figma GPS).
 *
 * Figma: node 15501:969 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconGps: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconGpsElement> & import("react").RefAttributes<HTMLWppIconGpsElement>>;
export default WppIconGps;
