import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconPitch extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconPitch extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconPitch` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconPitchElement extends WppElement<Components.WppIconPitch> {
    }
}
/**
 * WppIconPitch - Pitch / Presentation board icon.
 *
 * Figma: node 16344:1981 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content / Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconPitch: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconPitchElement> & import("react").RefAttributes<HTMLWppIconPitchElement>>;
export default WppIconPitch;
