import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconPrevious extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconPrevious extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconPrevious` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconPreviousElement extends WppElement<Components.WppIconPrevious> {
    }
}
/**
 * WppIconPrevious — Previous icon (Figma Previous).
 *
 * Figma: node 15501:1849 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconPrevious: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconPreviousElement> & import("react").RefAttributes<HTMLWppIconPreviousElement>>;
export default WppIconPrevious;
