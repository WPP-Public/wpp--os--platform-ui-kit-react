import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCart extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCart extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCart` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCartElement extends WppElement<Components.WppIconCart> {
    }
}
/**
 * WppIconCart — Cart icon (Figma Cart).
 *
 * Figma: node 15501:986 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCart: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCartElement> & import("react").RefAttributes<HTMLWppIconCartElement>>;
export default WppIconCart;
