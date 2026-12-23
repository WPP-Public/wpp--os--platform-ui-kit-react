import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconHistory extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconHistory extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconHistory` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconHistoryElement extends WppElement<Components.WppIconHistory> {
    }
}
/**
 * WppIconHistory — History icon (Figma History).
 *
 * Figma: node 15501:887 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconHistory: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconHistoryElement> & import("react").RefAttributes<HTMLWppIconHistoryElement>>;
export default WppIconHistory;
