import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconMusic extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconMusic extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconMusic` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconMusicElement extends WppElement<Components.WppIconMusic> {
    }
}
/**
 * WppIconMusic - Music / Audio / Song icon.
 *
 * Figma: node 15501:277 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media / Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconMusic: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconMusicElement> & import("react").RefAttributes<HTMLWppIconMusicElement>>;
export default WppIconMusic;
