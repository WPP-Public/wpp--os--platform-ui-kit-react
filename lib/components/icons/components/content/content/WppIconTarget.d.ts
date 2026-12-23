import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTarget extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTarget extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTarget` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTargetElement extends WppElement<Components.WppIconTarget> {
    }
}
/**
 * WppIconTarget — Target icon (Figma Target).
 *
 * Figma: node 15501:973 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTarget: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTargetElement> & import("react").RefAttributes<HTMLWppIconTargetElement>>;
export default WppIconTarget;
