import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconH1 extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconH1 extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconH1` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconH1Element extends WppElement<Components.WppIconH1> {
    }
}
/**
 * WppIconH1 — Size=H1 icon (Figma Size=H1).
 *
 * Figma: node 15501:649 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconH1: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconH1Element> & import("react").RefAttributes<HTMLWppIconH1Element>>;
export default WppIconH1;
