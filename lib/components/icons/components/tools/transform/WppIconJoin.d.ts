import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconJoin extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconJoin extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconJoin` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconJoinElement extends WppElement<Components.WppIconJoin> {
    }
}
/**
 * WppIconJoin — Join icon (Figma Merge: two lines joining into one arrow).
 *
 * Figma: node 15501:573 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools / Transform
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconJoin: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconJoinElement> & import("react").RefAttributes<HTMLWppIconJoinElement>>;
export default WppIconJoin;
