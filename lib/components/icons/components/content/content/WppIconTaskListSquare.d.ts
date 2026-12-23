import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTaskListSquare extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTaskListSquare extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTaskListSquare` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTaskListSquareElement extends WppElement<Components.WppIconTaskListSquare> {
    }
}
/**
 * WppIconTaskListSquare — Task List Square icon (Figma Task List Square).
 *
 * Figma: node 15501:994 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTaskListSquare: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTaskListSquareElement> & import("react").RefAttributes<HTMLWppIconTaskListSquareElement>>;
export default WppIconTaskListSquare;
