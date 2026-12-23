import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconAvailableUpdate extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconAvailableUpdate extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconAvailableUpdate` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconAvailableUpdateElement extends WppElement<Components.WppIconAvailableUpdate> {
    }
}
/**
 * WppIconAvailableUpdate — Available Update icon (Figma Available Update).
 *
 * Figma: node 15501:1799 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconAvailableUpdate: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconAvailableUpdateElement> & import("react").RefAttributes<HTMLWppIconAvailableUpdateElement>>;
export default WppIconAvailableUpdate;
