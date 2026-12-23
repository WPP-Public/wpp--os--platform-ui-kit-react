import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSearch extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSearch extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSearch` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSearchElement extends WppElement<Components.WppIconSearch> {
    }
}
/**
 * WppIconSearch — Search / Find / Inspect / Review icon.
 *
 * Figma: node 15501:1601 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content & Data actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSearch: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSearchElement> & import("react").RefAttributes<HTMLWppIconSearchElement>>;
export default WppIconSearch;
