import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconPair extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconPair extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconPair` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconPairElement extends WppElement<Components.WppIconPair> {
    }
}
/**
 * WppIconPair — Pair icon (Figma Pair).
 *
 * Figma: node 15501:1701 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconPair: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconPairElement> & import("react").RefAttributes<HTMLWppIconPairElement>>;
export default WppIconPair;
