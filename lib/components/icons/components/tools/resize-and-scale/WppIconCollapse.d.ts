import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCollapse extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCollapse extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCollapse` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCollapseElement extends WppElement<Components.WppIconCollapse> {
    }
}
/**
 * WppIconCollapse — Collapse icon (Figma Collapse).
 *
 * Figma: node 15501:602 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCollapse: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCollapseElement> & import("react").RefAttributes<HTMLWppIconCollapseElement>>;
export default WppIconCollapse;
