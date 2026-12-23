import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconMoney extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconMoney extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconMoney` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconMoneyElement extends WppElement<Components.WppIconMoney> {
    }
}
/**
 * WppIconMoney — Money  icon (Figma Money ).
 *
 * Figma: node 15501:977 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconMoney: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconMoneyElement> & import("react").RefAttributes<HTMLWppIconMoneyElement>>;
export default WppIconMoney;
