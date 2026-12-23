import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSmile extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSmile extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSmile` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSmileElement extends WppElement<Components.WppIconSmile> {
    }
}
/**
 * WppIconSmile — Smile icon (Figma Smile).
 *
 * Figma: node 15501:1286 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSmile: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSmileElement> & import("react").RefAttributes<HTMLWppIconSmileElement>>;
export default WppIconSmile;
