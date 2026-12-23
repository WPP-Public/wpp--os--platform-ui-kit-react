import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconFastForward extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconFastForward extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconFastForward` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconFastForwardElement extends WppElement<Components.WppIconFastForward> {
    }
}
/**
 * WppIconFastForward — Forward icon (Figma Forward).
 *
 * Figma: node 31531:90 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconFastForward: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconFastForwardElement> & import("react").RefAttributes<HTMLWppIconFastForwardElement>>;
export default WppIconFastForward;
