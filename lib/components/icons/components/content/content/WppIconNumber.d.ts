import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconNumber extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconNumber extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconNumber` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconNumberElement extends WppElement<Components.WppIconNumber> {
    }
}
/**
 * WppIconNumber — Number icon (Figma Number).
 *
 * Figma: node 20976:403 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconNumber: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconNumberElement> & import("react").RefAttributes<HTMLWppIconNumberElement>>;
export default WppIconNumber;
