import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconOutdoor extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconOutdoor extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconOutdoor` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconOutdoorElement extends WppElement<Components.WppIconOutdoor> {
    }
}
/**
 * WppIconOutdoor — Outdoor icon (Figma Outdoor).
 *
 * Figma: node 18278:730 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconOutdoor: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconOutdoorElement> & import("react").RefAttributes<HTMLWppIconOutdoorElement>>;
export default WppIconOutdoor;
