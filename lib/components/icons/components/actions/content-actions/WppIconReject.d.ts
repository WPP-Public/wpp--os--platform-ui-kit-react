import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconReject extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconReject extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconReject` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconRejectElement extends WppElement<Components.WppIconReject> {
    }
}
/**
 * WppIconReject — Reject / Cancel / Remove / Delete / Dismiss / Close icon.
 *
 * Figma: node 15501:1769 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions / Content Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconReject: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconRejectElement> & import("react").RefAttributes<HTMLWppIconRejectElement>>;
export default WppIconReject;
