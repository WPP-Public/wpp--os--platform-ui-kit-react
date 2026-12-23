import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconWorkshop extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconWorkshop extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconWorkshop` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconWorkshopElement extends WppElement<Components.WppIconWorkshop> {
    }
}
/**
 * WppIconWorkshop — Workshop icon (Figma Workshop).
 *
 * Figma: node 16344:1982 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconWorkshop: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconWorkshopElement> & import("react").RefAttributes<HTMLWppIconWorkshopElement>>;
export default WppIconWorkshop;
