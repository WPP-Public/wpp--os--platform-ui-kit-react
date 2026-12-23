import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconClose extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconClose extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconClose` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCloseElement extends WppElement<Components.WppIconClose> {
    }
}
/**
 * WppIconClose — Close / Cancel / Remove / Delete / Dismiss / Reject / Clear icon.
 *
 * Figma: node 15501:1755 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions / Content Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconClose: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCloseElement> & import("react").RefAttributes<HTMLWppIconCloseElement>>;
export default WppIconClose;
