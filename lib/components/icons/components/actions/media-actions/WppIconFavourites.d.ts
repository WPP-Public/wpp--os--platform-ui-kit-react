import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconFavourites extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconFavourites extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconFavourites` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconFavouritesElement extends WppElement<Components.WppIconFavourites> {
    }
}
/**
 * WppIconFavourites — Favourite / Star / Bookmark icon (Figma Favourite, Selected=Off).
 *
 * Figma: node 15501:1952 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions / Media Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconFavourites: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconFavouritesElement> & import("react").RefAttributes<HTMLWppIconFavouritesElement>>;
export default WppIconFavourites;
