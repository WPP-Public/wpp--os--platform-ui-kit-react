import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSegmentedControl extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSegmentedControl extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSegmentedControl` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSegmentedControlElement extends WppElement<Components.WppIconSegmentedControl> {
    }
}
/**
 * WppIconSegmentedControl — Segmented Control icon (Figma Segmented Control).
 *
 * Figma: node 21103:129 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSegmentedControl: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSegmentedControlElement> & import("react").RefAttributes<HTMLWppIconSegmentedControlElement>>;
export default WppIconSegmentedControl;
