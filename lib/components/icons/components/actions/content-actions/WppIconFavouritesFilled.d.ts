import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconFavouritesFilled extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconFavouritesFilled extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconFavouritesFilled` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconFavouritesFilledElement extends WppElement<Components.WppIconFavouritesFilled> {
    }
}
/**
 * WppIconFavouritesFilled — Selected=On (Favourite) icon (Figma Selected=On (Favourite)).
 *
 * Figma: node 15501:1954 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconFavouritesFilled: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconFavouritesFilledElement> & import("react").RefAttributes<HTMLWppIconFavouritesFilledElement>>;
export default WppIconFavouritesFilled;
