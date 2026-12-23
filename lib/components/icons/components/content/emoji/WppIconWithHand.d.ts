import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconWithHand extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconWithHand extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconWithHand` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconWithHandElement extends WppElement<Components.WppIconWithHand> {
    }
}
/**
 * WppIconWithHand — With Hand icon (Figma With Hand).
 *
 * Figma: node 15501:1294 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconWithHand: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconWithHandElement> & import("react").RefAttributes<HTMLWppIconWithHandElement>>;
export default WppIconWithHand;
