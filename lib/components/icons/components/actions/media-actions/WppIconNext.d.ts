import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconNext extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconNext extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconNext` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconNextElement extends WppElement<Components.WppIconNext> {
    }
}
/**
 * WppIconNext — Next icon (Figma Next).
 *
 * Figma: node 15501:1853 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconNext: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconNextElement> & import("react").RefAttributes<HTMLWppIconNextElement>>;
export default WppIconNext;
