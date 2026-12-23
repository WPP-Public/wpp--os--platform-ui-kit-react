import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconLaptop extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconLaptop extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconLaptop` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconLaptopElement extends WppElement<Components.WppIconLaptop> {
    }
}
/**
 * WppIconLaptop — Laptop icon (Figma Laptop).
 *
 * Figma: node 16344:1970 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconLaptop: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconLaptopElement> & import("react").RefAttributes<HTMLWppIconLaptopElement>>;
export default WppIconLaptop;
