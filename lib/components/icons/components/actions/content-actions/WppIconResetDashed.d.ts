import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconResetDashed extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconResetDashed extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconResetDashed` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconResetDashedElement extends WppElement<Components.WppIconResetDashed> {
    }
}
/**
 * WppIconResetDashed — Reset / Restart (dashed ring) icon.
 *
 * Figma: node 15501:1999 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions / Content Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconResetDashed: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconResetDashedElement> & import("react").RefAttributes<HTMLWppIconResetDashedElement>>;
export default WppIconResetDashed;
