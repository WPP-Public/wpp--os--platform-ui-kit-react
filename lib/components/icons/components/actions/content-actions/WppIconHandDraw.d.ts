import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconHandDraw extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconHandDraw extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconHandDraw` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconHandDrawElement extends WppElement<Components.WppIconHandDraw> {
    }
}
/**
 * WppIconHandDraw — Hand Draw icon (Figma Hand Draw).
 *
 * Figma: node 15501:1742 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconHandDraw: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconHandDrawElement> & import("react").RefAttributes<HTMLWppIconHandDrawElement>>;
export default WppIconHandDraw;
