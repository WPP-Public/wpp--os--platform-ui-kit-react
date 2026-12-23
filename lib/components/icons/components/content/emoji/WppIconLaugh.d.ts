import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconLaugh extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconLaugh extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconLaugh` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconLaughElement extends WppElement<Components.WppIconLaugh> {
    }
}
/**
 * WppIconLaugh — Laugh icon (Figma Laugh).
 *
 * Figma: node 15501:1298 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconLaugh: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconLaughElement> & import("react").RefAttributes<HTMLWppIconLaughElement>>;
export default WppIconLaugh;
