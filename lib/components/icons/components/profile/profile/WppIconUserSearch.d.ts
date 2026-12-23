import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconUserSearch extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconUserSearch extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconUserSearch` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconUserSearchElement extends WppElement<Components.WppIconUserSearch> {
    }
}
/**
 * WppIconUserSearch — User Search icon (Figma User Search).
 *
 * Figma: node 15501:199 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Profile
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconUserSearch: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconUserSearchElement> & import("react").RefAttributes<HTMLWppIconUserSearchElement>>;
export default WppIconUserSearch;
