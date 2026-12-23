import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSquareHint extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSquareHint extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSquareHint` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSquareHintElement extends WppElement<Components.WppIconSquareHint> {
    }
}
/**
 * WppIconSquareHint — Square Hint icon (Figma Square Hint).
 *
 * Figma: node 15501:1259 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSquareHint: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSquareHintElement> & import("react").RefAttributes<HTMLWppIconSquareHintElement>>;
export default WppIconSquareHint;
