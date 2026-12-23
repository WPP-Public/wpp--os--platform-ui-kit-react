import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconEnter extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconEnter extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconEnter` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconEnterElement extends WppElement<Components.WppIconEnter> {
    }
}
/**
 * WppIconEnter — Enter icon (Figma Enter).
 *
 * Figma: node 15501:1517 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Arrows
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconEnter: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconEnterElement> & import("react").RefAttributes<HTMLWppIconEnterElement>>;
export default WppIconEnter;
