import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTaskList extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTaskList extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTaskList` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTaskListElement extends WppElement<Components.WppIconTaskList> {
    }
}
/**
 * WppIconTaskList — Task List icon (Figma Task List).
 *
 * Figma: node 15501:990 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTaskList: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTaskListElement> & import("react").RefAttributes<HTMLWppIconTaskListElement>>;
export default WppIconTaskList;
