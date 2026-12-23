import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconOrderedList extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconOrderedList extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconOrderedList` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconOrderedListElement extends WppElement<Components.WppIconOrderedList> {
    }
}
/**
 * WppIconOrderedList — Number List icon (Figma Number List).
 *
 * Figma: node 15501:541 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconOrderedList: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconOrderedListElement> & import("react").RefAttributes<HTMLWppIconOrderedListElement>>;
export default WppIconOrderedList;
