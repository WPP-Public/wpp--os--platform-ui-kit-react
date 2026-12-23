import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconAddApp extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconAddApp extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconAddApp` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconAddAppElement extends WppElement<Components.WppIconAddApp> {
    }
}
/**
 * WppIconAddApp — Add app / Add widget / New module icon.
 *
 * Figma: node 15501:355 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconAddApp: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconAddAppElement> & import("react").RefAttributes<HTMLWppIconAddAppElement>>;
export default WppIconAddApp;
