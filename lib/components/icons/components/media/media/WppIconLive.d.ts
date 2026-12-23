import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconLive extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconLive extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconLive` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconLiveElement extends WppElement<Components.WppIconLive> {
    }
}
/**
 * WppIconLive — Live icon (Figma Live).
 *
 * Figma: node 15501:265 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconLive: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconLiveElement> & import("react").RefAttributes<HTMLWppIconLiveElement>>;
export default WppIconLive;
