import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconRemoveApp extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconRemoveApp extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconRemoveApp` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconRemoveAppElement extends WppElement<Components.WppIconRemoveApp> {
    }
}
/**
 * WppIconRemoveApp — Remove App icon (Figma Remove App).
 *
 * Figma: node 15501:359 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconRemoveApp: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconRemoveAppElement> & import("react").RefAttributes<HTMLWppIconRemoveAppElement>>;
export default WppIconRemoveApp;
