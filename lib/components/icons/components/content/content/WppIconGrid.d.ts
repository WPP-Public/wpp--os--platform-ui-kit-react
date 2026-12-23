import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconGrid extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconGrid extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconGrid` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconGridElement extends WppElement<Components.WppIconGrid> {
    }
}
/**
 * WppIconGrid — Grid icon (Figma Grid).
 *
 * Figma: node 15501:875 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconGrid: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconGridElement> & import("react").RefAttributes<HTMLWppIconGridElement>>;
export default WppIconGrid;
