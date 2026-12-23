import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSticker extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSticker extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSticker` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconStickerElement extends WppElement<Components.WppIconSticker> {
    }
}
/**
 * WppIconSticker — Sticker icon (Figma Sticker).
 *
 * Figma: node 15501:302 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSticker: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconStickerElement> & import("react").RefAttributes<HTMLWppIconStickerElement>>;
export default WppIconSticker;
