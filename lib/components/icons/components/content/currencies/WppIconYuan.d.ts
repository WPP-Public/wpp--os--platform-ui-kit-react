import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconYuan extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconYuan extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconYuan` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconYuanElement extends WppElement<Components.WppIconYuan> {
    }
}
/**
 * WppIconYuan — Yuan icon (Figma Yuan).
 *
 * Figma: node 16344:1963 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconYuan: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconYuanElement> & import("react").RefAttributes<HTMLWppIconYuanElement>>;
export default WppIconYuan;
