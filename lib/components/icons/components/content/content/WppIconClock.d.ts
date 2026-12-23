import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconClock extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconClock extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconClock` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconClockElement extends WppElement<Components.WppIconClock> {
    }
}
/**
 * WppIconClock — Clock / Time / Watch icon.
 *
 * Figma: node 15501:891 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconClock: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconClockElement> & import("react").RefAttributes<HTMLWppIconClockElement>>;
export default WppIconClock;
