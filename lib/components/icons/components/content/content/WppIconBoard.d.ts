import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBoard extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBoard extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBoard` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBoardElement extends WppElement<Components.WppIconBoard> {
    }
}
/**
 * WppIconBoard — Board icon (Figma Board).
 *
 * Figma: node 15501:871 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBoard: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBoardElement> & import("react").RefAttributes<HTMLWppIconBoardElement>>;
export default WppIconBoard;
