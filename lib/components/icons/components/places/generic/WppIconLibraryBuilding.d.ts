import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconLibraryBuilding extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconLibraryBuilding extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconLibraryBuilding` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconLibraryBuildingElement extends WppElement<Components.WppIconLibraryBuilding> {
    }
}
/**
 * WppIconLibraryBuilding — Library icon (Figma Library).
 *
 * Figma: node 18278:727 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconLibraryBuilding: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconLibraryBuildingElement> & import("react").RefAttributes<HTMLWppIconLibraryBuildingElement>>;
export default WppIconLibraryBuilding;
