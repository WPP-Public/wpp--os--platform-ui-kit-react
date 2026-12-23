import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconShutDown extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconShutDown extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconShutDown` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconShutDownElement extends WppElement<Components.WppIconShutDown> {
    }
}
/**
 * WppIconShutDown — Shut Down / Turn Off / Disconnect / Power icon.
 *
 * Figma: node 15501:1643 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content & Data actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconShutDown: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconShutDownElement> & import("react").RefAttributes<HTMLWppIconShutDownElement>>;
export default WppIconShutDown;
