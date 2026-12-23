import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconPen extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconPen extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconPen` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconPenElement extends WppElement<Components.WppIconPen> {
    }
}
/**
 * WppIconPen — Pen icon (Figma Pen).
 *
 * Figma: node 15501:1722 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconPen: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconPenElement> & import("react").RefAttributes<HTMLWppIconPenElement>>;
export default WppIconPen;
