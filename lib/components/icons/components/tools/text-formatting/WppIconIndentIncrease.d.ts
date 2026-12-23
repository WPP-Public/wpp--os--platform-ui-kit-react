import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconIndentIncrease extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconIndentIncrease extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconIndentIncrease` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconIndentIncreaseElement extends WppElement<Components.WppIconIndentIncrease> {
    }
}
/**
 * WppIconIndentIncrease — Increase Indent icon (Figma Increase Indent).
 *
 * Figma: node 18719:102 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconIndentIncrease: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconIndentIncreaseElement> & import("react").RefAttributes<HTMLWppIconIndentIncreaseElement>>;
export default WppIconIndentIncrease;
