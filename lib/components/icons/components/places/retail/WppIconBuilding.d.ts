import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBuilding extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBuilding extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBuilding` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBuildingElement extends WppElement<Components.WppIconBuilding> {
    }
}
/**
 * WppIconBuilding — Building icon (Figma Building).
 *
 * Figma: node 30463:82 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBuilding: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBuildingElement> & import("react").RefAttributes<HTMLWppIconBuildingElement>>;
export default WppIconBuilding;
