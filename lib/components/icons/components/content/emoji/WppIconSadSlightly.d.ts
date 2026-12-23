import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSadSlightly extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSadSlightly extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSadSlightly` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSadSlightlyElement extends WppElement<Components.WppIconSadSlightly> {
    }
}
/**
 * WppIconSadSlightly — Sad Slightly icon (Figma Sad Slightly).
 *
 * Figma: node 15501:1314 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSadSlightly: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSadSlightlyElement> & import("react").RefAttributes<HTMLWppIconSadSlightlyElement>>;
export default WppIconSadSlightly;
