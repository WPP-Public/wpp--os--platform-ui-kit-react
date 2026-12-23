import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconFill extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconFill extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconFill` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconFillElement extends WppElement<Components.WppIconFill> {
    }
}
/**
 * WppIconFill — Fill icon (Figma Fill).
 *
 * Figma: node 15501:1730 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconFill: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconFillElement> & import("react").RefAttributes<HTMLWppIconFillElement>>;
export default WppIconFill;
