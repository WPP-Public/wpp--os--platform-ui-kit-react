import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconJson extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconJson extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconJson` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconJsonElement extends WppElement<Components.WppIconJson> {
    }
}
/**
 * WppIconJson — Json icon (Figma Json).
 *
 * Figma: node 31140:114 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconJson: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconJsonElement> & import("react").RefAttributes<HTMLWppIconJsonElement>>;
export default WppIconJson;
