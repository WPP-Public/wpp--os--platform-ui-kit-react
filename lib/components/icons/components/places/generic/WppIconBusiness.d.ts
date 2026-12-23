import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBusiness extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBusiness extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBusiness` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBusinessElement extends WppElement<Components.WppIconBusiness> {
    }
}
/**
 * WppIconBusiness — Business icon (Figma Business).
 *
 * Figma: node 18278:729 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBusiness: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBusinessElement> & import("react").RefAttributes<HTMLWppIconBusinessElement>>;
export default WppIconBusiness;
