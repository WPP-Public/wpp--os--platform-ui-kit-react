import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconInfo extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconInfo extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconInfo` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconInfoElement extends WppElement<Components.WppIconInfo> {
    }
}
/**
 * WppIconInfo — Info icon (Figma Info).
 *
 * Figma: node 15501:1345 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconInfo: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconInfoElement> & import("react").RefAttributes<HTMLWppIconInfoElement>>;
export default WppIconInfo;
