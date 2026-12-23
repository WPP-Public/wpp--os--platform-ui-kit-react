import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconH3 extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconH3 extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconH3` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconH3Element extends WppElement<Components.WppIconH3> {
    }
}
/**
 * WppIconH3 — Size=H3 icon (Figma Size=H3).
 *
 * Figma: node 15501:653 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconH3: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconH3Element> & import("react").RefAttributes<HTMLWppIconH3Element>>;
export default WppIconH3;
