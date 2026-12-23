import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconAi extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconAi extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconAi` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconAiElement extends WppElement<Components.WppIconAi> {
    }
}
/**
 * WppIconAi — AI icon (Figma AI).
 *
 * Figma: node 19092:419 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconAi: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconAiElement> & import("react").RefAttributes<HTMLWppIconAiElement>>;
export default WppIconAi;
