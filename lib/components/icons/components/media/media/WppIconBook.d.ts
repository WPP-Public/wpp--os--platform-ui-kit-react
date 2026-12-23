import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBook extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBook extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBook` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBookElement extends WppElement<Components.WppIconBook> {
    }
}
/**
 * WppIconBook — Book icon (Figma Book).
 *
 * Figma: node 15501:327 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBook: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBookElement> & import("react").RefAttributes<HTMLWppIconBookElement>>;
export default WppIconBook;
