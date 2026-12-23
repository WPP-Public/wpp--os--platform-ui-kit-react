import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconOutdoorMedia extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconOutdoorMedia extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconOutdoorMedia` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconOutdoorMediaElement extends WppElement<Components.WppIconOutdoorMedia> {
    }
}
/**
 * WppIconOutdoorMedia — Outdoor Media icon (Figma Outdoor Media).
 *
 * Figma: node 16344:1978 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconOutdoorMedia: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconOutdoorMediaElement> & import("react").RefAttributes<HTMLWppIconOutdoorMediaElement>>;
export default WppIconOutdoorMedia;
