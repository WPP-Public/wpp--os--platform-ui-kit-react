import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconLeaf extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconLeaf extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconLeaf` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconLeafElement extends WppElement<Components.WppIconLeaf> {
    }
}
/**
 * WppIconLeaf — Leaf icon (Figma Leaf).
 *
 * Figma: node 20295:929 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconLeaf: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconLeafElement> & import("react").RefAttributes<HTMLWppIconLeafElement>>;
export default WppIconLeaf;
