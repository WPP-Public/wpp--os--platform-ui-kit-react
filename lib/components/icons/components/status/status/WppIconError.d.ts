import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconError extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconError extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconError` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconErrorElement extends WppElement<Components.WppIconError> {
    }
}
/**
 * WppIconError — Error / Danger / Stop / Blocked icon.
 *
 * Figma: node 15501:152 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Status
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconError: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconErrorElement> & import("react").RefAttributes<HTMLWppIconErrorElement>>;
export default WppIconError;
