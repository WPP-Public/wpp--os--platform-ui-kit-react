import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconH2 extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconH2 extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconH2` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconH2Element extends WppElement<Components.WppIconH2> {
    }
}
/**
 * WppIconH2 — Size=H2 icon (Figma Size=H2).
 *
 * Figma: node 15501:651 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconH2: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconH2Element> & import("react").RefAttributes<HTMLWppIconH2Element>>;
export default WppIconH2;
