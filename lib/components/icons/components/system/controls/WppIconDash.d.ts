import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDash extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconDash extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconDash` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDashElement extends WppElement<Components.WppIconDash> {
    }
}
/**
 * WppIconDash — short horizontal dash/minus control icon.
 *
 * Figma: node 15501:130 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: System / Controls
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDash: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconDashElement> & import("react").RefAttributes<HTMLWppIconDashElement>>;
export default WppIconDash;
