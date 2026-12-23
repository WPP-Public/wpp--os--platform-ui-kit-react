import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconKey extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconKey extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconKey` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconKeyElement extends WppElement<Components.WppIconKey> {
    }
}
/**
 * WppIconKey — Key icon (Figma Key).
 *
 * Figma: node 15501:899 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconKey: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconKeyElement> & import("react").RefAttributes<HTMLWppIconKeyElement>>;
export default WppIconKey;
