import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconInstallUpdate extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconInstallUpdate extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconInstallUpdate` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconInstallUpdateElement extends WppElement<Components.WppIconInstallUpdate> {
    }
}
/**
 * WppIconInstallUpdate — Install Update icon (Figma Install Update).
 *
 * Figma: node 15501:1786 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconInstallUpdate: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconInstallUpdateElement> & import("react").RefAttributes<HTMLWppIconInstallUpdateElement>>;
export default WppIconInstallUpdate;
