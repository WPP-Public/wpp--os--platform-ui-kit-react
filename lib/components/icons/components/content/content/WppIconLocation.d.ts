import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconLocation extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconLocation extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconLocation` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconLocationElement extends WppElement<Components.WppIconLocation> {
    }
}
/**
 * WppIconLocation — Location icon (Figma Location).
 *
 * Figma: node 15501:965 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconLocation: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconLocationElement> & import("react").RefAttributes<HTMLWppIconLocationElement>>;
export default WppIconLocation;
