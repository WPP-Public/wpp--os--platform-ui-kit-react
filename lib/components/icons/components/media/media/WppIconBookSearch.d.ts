import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBookSearch extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBookSearch extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBookSearch` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBookSearchElement extends WppElement<Components.WppIconBookSearch> {
    }
}
/**
 * WppIconBookSearch — Book Search icon (Figma Book Search).
 *
 * Figma: node 15501:339 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBookSearch: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBookSearchElement> & import("react").RefAttributes<HTMLWppIconBookSearchElement>>;
export default WppIconBookSearch;
