import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconAutoSum extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconAutoSum extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconAutoSum` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconAutoSumElement extends WppElement<Components.WppIconAutoSum> {
    }
}
/**
 * WppIconAutoSum — AutoSum icon (Figma AutoSum).
 *
 * Figma: node 15501:1709 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconAutoSum: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconAutoSumElement> & import("react").RefAttributes<HTMLWppIconAutoSumElement>>;
export default WppIconAutoSum;
