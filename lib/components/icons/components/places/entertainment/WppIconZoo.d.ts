import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconZoo extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconZoo extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconZoo` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconZooElement extends WppElement<Components.WppIconZoo> {
    }
}
/**
 * WppIconZoo — ZOO icon (Figma ZOO).
 *
 * Figma: node 18278:646 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconZoo: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconZooElement> & import("react").RefAttributes<HTMLWppIconZooElement>>;
export default WppIconZoo;
