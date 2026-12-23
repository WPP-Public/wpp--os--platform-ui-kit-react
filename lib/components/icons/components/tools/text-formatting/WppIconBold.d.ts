import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBold extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBold extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBold` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBoldElement extends WppElement<Components.WppIconBold> {
    }
}
/**
 * WppIconBold — Bold icon (Figma Bold).
 *
 * Figma: node 15501:521 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBold: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBoldElement> & import("react").RefAttributes<HTMLWppIconBoldElement>>;
export default WppIconBold;
