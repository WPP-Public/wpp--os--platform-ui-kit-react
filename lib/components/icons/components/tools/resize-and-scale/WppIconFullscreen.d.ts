import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconFullscreen extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconFullscreen extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconFullscreen` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconFullscreenElement extends WppElement<Components.WppIconFullscreen> {
    }
}
/**
 * WppIconFullscreen — Type=Maximise icon (Figma Type=Maximise).
 *
 * Figma: node 15501:791 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconFullscreen: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconFullscreenElement> & import("react").RefAttributes<HTMLWppIconFullscreenElement>>;
export default WppIconFullscreen;
