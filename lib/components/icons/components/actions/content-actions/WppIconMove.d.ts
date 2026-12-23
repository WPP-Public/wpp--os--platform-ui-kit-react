import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconMove extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconMove extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconMove` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconMoveElement extends WppElement<Components.WppIconMove> {
    }
}
/**
 * WppIconMove — Move icon (Figma Move).
 *
 * Figma: node 15501:1685 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconMove: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconMoveElement> & import("react").RefAttributes<HTMLWppIconMoveElement>>;
export default WppIconMove;
