import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconFullscreenMinimise extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconFullscreenMinimise extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconFullscreenMinimise` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconFullscreenMinimiseElement extends WppElement<Components.WppIconFullscreenMinimise> {
    }
}
/**
 * WppIconFullscreenMinimise — Type=Minimise icon (Figma Type=Minimise).
 *
 * Figma: node 15501:793 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconFullscreenMinimise: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconFullscreenMinimiseElement> & import("react").RefAttributes<HTMLWppIconFullscreenMinimiseElement>>;
export default WppIconFullscreenMinimise;
