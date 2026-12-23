import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSort extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSort extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSort` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSortElement extends WppElement<Components.WppIconSort> {
    }
}
/**
 * WppIconSort — Sort / Arrows Up-Down icon.
 *
 * Figma: node 17292:107 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions / Filter
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 *
 * `color` defaults to the theme's icon colour, like every plain icon (`docs/api/README.md` §2.7).
 */
export declare const WppIconSort: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSortElement> & import("react").RefAttributes<HTMLWppIconSortElement>>;
export default WppIconSort;
