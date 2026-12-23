import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconColumnsOne extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconColumnsOne extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconColumnsOne` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconColumnsOneElement extends WppElement<Components.WppIconColumnsOne> {
    }
}
/**
 * WppIconColumnsOne — Amount=1 icon (Figma Amount=1).
 *
 * Figma: node 21089:903 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconColumnsOne: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconColumnsOneElement> & import("react").RefAttributes<HTMLWppIconColumnsOneElement>>;
export default WppIconColumnsOne;
