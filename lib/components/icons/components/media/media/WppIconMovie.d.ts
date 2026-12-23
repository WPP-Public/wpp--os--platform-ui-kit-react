import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconMovie extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconMovie extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconMovie` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconMovieElement extends WppElement<Components.WppIconMovie> {
    }
}
/**
 * WppIconMovie — Movie icon (Figma Movie).
 *
 * Figma: node 15501:273 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconMovie: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconMovieElement> & import("react").RefAttributes<HTMLWppIconMovieElement>>;
export default WppIconMovie;
