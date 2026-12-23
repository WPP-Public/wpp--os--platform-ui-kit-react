import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCurrency extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCurrency extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCurrency` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCurrencyElement extends WppElement<Components.WppIconCurrency> {
    }
}
/**
 * WppIconCurrency — Currency  icon (Figma Currency ).
 *
 * Figma: node 15501:981 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCurrency: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCurrencyElement> & import("react").RefAttributes<HTMLWppIconCurrencyElement>>;
export default WppIconCurrency;
