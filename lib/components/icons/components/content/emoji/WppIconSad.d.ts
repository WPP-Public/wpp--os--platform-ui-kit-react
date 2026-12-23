import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSad extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSad extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSad` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSadElement extends WppElement<Components.WppIconSad> {
    }
}
/**
 * WppIconSad — Sad icon (Figma Sad).
 *
 * Figma: node 15501:1310 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSad: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSadElement> & import("react").RefAttributes<HTMLWppIconSadElement>>;
export default WppIconSad;
