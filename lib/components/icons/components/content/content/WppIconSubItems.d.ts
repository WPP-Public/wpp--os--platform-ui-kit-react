import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSubItems extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSubItems extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSubItems` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSubItemsElement extends WppElement<Components.WppIconSubItems> {
    }
}
/**
 * WppIconSubItems — Sub-items icon (Figma Sub-items).
 *
 * Figma: node 20545:133 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSubItems: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSubItemsElement> & import("react").RefAttributes<HTMLWppIconSubItemsElement>>;
export default WppIconSubItems;
