import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDesign extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconDesign extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconDesign` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDesignElement extends WppElement<Components.WppIconDesign> {
    }
}
/**
 * WppIconDesign — Design icon (Figma Design).
 *
 * Figma: node 15501:916 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDesign: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconDesignElement> & import("react").RefAttributes<HTMLWppIconDesignElement>>;
export default WppIconDesign;
