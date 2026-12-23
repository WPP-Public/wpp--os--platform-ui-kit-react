import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconExpand extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconExpand extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconExpand` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconExpandElement extends WppElement<Components.WppIconExpand> {
    }
}
/**
 * WppIconExpand — Expand icon (Figma Expand).
 *
 * Figma: node 15501:606 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconExpand: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconExpandElement> & import("react").RefAttributes<HTMLWppIconExpandElement>>;
export default WppIconExpand;
