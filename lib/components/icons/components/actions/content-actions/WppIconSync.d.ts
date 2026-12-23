import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSync extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSync extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSync` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSyncElement extends WppElement<Components.WppIconSync> {
    }
}
/**
 * WppIconSync — Sync / Arrows / Connect icon.
 *
 * Figma: node 15501:1625 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content & Data actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSync: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSyncElement> & import("react").RefAttributes<HTMLWppIconSyncElement>>;
export default WppIconSync;
