import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconGif extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconGif extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconGif` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconGifElement extends WppElement<Components.WppIconGif> {
    }
}
/**
 * WppIconGif — GIF icon (Figma GIF).
 *
 * Figma: node 15501:245 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconGif: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconGifElement> & import("react").RefAttributes<HTMLWppIconGifElement>>;
export default WppIconGif;
