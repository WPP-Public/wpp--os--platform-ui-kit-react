import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconAttach extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconAttach extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconAttach` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconAttachElement extends WppElement<Components.WppIconAttach> {
    }
}
/**
 * WppIconAttach — Attach icon (Figma Attach).
 *
 * Figma: node 15501:1664 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconAttach: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconAttachElement> & import("react").RefAttributes<HTMLWppIconAttachElement>>;
export default WppIconAttach;
