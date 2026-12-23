import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconStrikeThrough extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconStrikeThrough extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconStrikeThrough` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconStrikeThroughElement extends WppElement<Components.WppIconStrikeThrough> {
    }
}
/**
 * WppIconStrikeThrough — Strikethrough icon (Figma Strikethrough).
 *
 * Figma: node 15501:529 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconStrikeThrough: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconStrikeThroughElement> & import("react").RefAttributes<HTMLWppIconStrikeThroughElement>>;
export default WppIconStrikeThrough;
