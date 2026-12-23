import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconPinned extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconPinned extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconPinned` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconPinnedElement extends WppElement<Components.WppIconPinned> {
    }
}
/**
 * WppIconPinned — Pinned / Attached icon (filled/on state).
 *
 * Figma: node 18680:172 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions / Content Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconPinned: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconPinnedElement> & import("react").RefAttributes<HTMLWppIconPinnedElement>>;
export default WppIconPinned;
