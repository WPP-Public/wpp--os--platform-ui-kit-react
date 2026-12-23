import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconText extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconText extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconText` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTextElement extends WppElement<Components.WppIconText> {
    }
}
/**
 * WppIconText — Text icon (Figma Text).
 *
 * Figma: node 15501:509 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconText: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTextElement> & import("react").RefAttributes<HTMLWppIconTextElement>>;
export default WppIconText;
