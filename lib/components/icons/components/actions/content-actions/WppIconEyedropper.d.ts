import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconEyedropper extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconEyedropper extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconEyedropper` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconEyedropperElement extends WppElement<Components.WppIconEyedropper> {
    }
}
/**
 * WppIconEyedropper — Eyedropper icon (Figma Eyedropper).
 *
 * Figma: node 15501:1734 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconEyedropper: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconEyedropperElement> & import("react").RefAttributes<HTMLWppIconEyedropperElement>>;
export default WppIconEyedropper;
