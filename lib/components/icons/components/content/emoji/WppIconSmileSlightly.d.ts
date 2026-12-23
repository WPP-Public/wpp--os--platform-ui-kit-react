import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSmileSlightly extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSmileSlightly extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSmileSlightly` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSmileSlightlyElement extends WppElement<Components.WppIconSmileSlightly> {
    }
}
/**
 * WppIconSmileSlightly — Smile Slightly icon (Figma Smile Slightly).
 *
 * Figma: node 15501:1318 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSmileSlightly: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSmileSlightlyElement> & import("react").RefAttributes<HTMLWppIconSmileSlightlyElement>>;
export default WppIconSmileSlightly;
