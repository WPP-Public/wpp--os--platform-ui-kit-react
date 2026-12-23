import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconUnderline extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconUnderline extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconUnderline` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconUnderlineElement extends WppElement<Components.WppIconUnderline> {
    }
}
/**
 * WppIconUnderline — Underline icon (Figma Underline).
 *
 * Figma: node 15501:533 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconUnderline: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconUnderlineElement> & import("react").RefAttributes<HTMLWppIconUnderlineElement>>;
export default WppIconUnderline;
