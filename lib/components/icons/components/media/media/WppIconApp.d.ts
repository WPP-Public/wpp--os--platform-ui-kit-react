import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconApp extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconApp extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconApp` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconAppElement extends WppElement<Components.WppIconApp> {
    }
}
/**
 * WppIconApp — Apps icon (Figma Apps).
 *
 * Figma: node 15501:351 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconApp: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconAppElement> & import("react").RefAttributes<HTMLWppIconAppElement>>;
export default WppIconApp;
