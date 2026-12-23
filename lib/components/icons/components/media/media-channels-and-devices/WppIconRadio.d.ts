import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconRadio extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconRadio extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconRadio` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconRadioElement extends WppElement<Components.WppIconRadio> {
    }
}
/**
 * WppIconRadio — Radio icon (Figma Radio).
 *
 * Figma: node 16344:1976 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconRadio: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconRadioElement> & import("react").RefAttributes<HTMLWppIconRadioElement>>;
export default WppIconRadio;
