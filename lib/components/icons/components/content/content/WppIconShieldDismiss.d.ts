import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconShieldDismiss extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconShieldDismiss extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconShieldDismiss` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconShieldDismissElement extends WppElement<Components.WppIconShieldDismiss> {
    }
}
/**
 * WppIconShieldDismiss — Shield Dismiss icon (Figma Shield Dismiss).
 *
 * Figma: node 15501:957 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconShieldDismiss: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconShieldDismissElement> & import("react").RefAttributes<HTMLWppIconShieldDismissElement>>;
export default WppIconShieldDismiss;
