import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconFilter extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconFilter extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconFilter` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconFilterElement extends WppElement<Components.WppIconFilter> {
    }
}
/**
 * WppIconFilter — Filter / Funnel icon.
 *
 * Figma: node 15501:1814 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions / Filter
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconFilter: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconFilterElement> & import("react").RefAttributes<HTMLWppIconFilterElement>>;
export default WppIconFilter;
