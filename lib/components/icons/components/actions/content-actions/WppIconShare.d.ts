import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconShare extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconShare extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconShare` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconShareElement extends WppElement<Components.WppIconShare> {
    }
}
/**
 * WppIconShare — Share / Send / Social icon.
 *
 * Figma: node 15501:1629 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content & Data actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconShare: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconShareElement> & import("react").RefAttributes<HTMLWppIconShareElement>>;
export default WppIconShare;
