import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTrendDescent extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTrendDescent extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTrendDescent` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTrendDescentElement extends WppElement<Components.WppIconTrendDescent> {
    }
}
/**
 * WppIconTrendDescent — Type=Descent icon (Figma Type=Descent).
 *
 * Figma: node 15501:1576 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Arrows
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTrendDescent: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTrendDescentElement> & import("react").RefAttributes<HTMLWppIconTrendDescentElement>>;
export default WppIconTrendDescent;
