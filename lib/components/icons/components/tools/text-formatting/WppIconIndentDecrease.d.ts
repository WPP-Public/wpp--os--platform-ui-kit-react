import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconIndentDecrease extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconIndentDecrease extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconIndentDecrease` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconIndentDecreaseElement extends WppElement<Components.WppIconIndentDecrease> {
    }
}
/**
 * WppIconIndentDecrease — Decrease Indent icon (Figma Decrease Indent).
 *
 * Figma: node 18719:104 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconIndentDecrease: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconIndentDecreaseElement> & import("react").RefAttributes<HTMLWppIconIndentDecreaseElement>>;
export default WppIconIndentDecrease;
