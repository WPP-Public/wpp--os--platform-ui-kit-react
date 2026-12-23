import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconUnpinned extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconUnpinned extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconUnpinned` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconUnpinnedElement extends WppElement<Components.WppIconUnpinned> {
    }
}
/**
 * WppIconUnpinned — Unpinned / Unattached icon (outline/off state).
 *
 * Figma: node 15501:1668 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions / Content Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconUnpinned: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconUnpinnedElement> & import("react").RefAttributes<HTMLWppIconUnpinnedElement>>;
export default WppIconUnpinned;
