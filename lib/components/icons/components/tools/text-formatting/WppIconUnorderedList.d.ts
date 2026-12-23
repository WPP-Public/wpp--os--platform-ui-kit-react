import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconUnorderedList extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconUnorderedList extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconUnorderedList` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconUnorderedListElement extends WppElement<Components.WppIconUnorderedList> {
    }
}
/**
 * WppIconUnorderedList — Bullet List icon (Figma Bullet List).
 *
 * Figma: node 15501:537 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconUnorderedList: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconUnorderedListElement> & import("react").RefAttributes<HTMLWppIconUnorderedListElement>>;
export default WppIconUnorderedList;
