import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconNeutralTrading extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconNeutralTrading extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconNeutralTrading` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconNeutralTradingElement extends WppElement<Components.WppIconNeutralTrading> {
    }
}
/**
 * WppIconNeutralTrading — Neutral Trading  icon (Figma Neutral Trading ).
 *
 * Figma: node 15501:1106 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconNeutralTrading: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconNeutralTradingElement> & import("react").RefAttributes<HTMLWppIconNeutralTradingElement>>;
export default WppIconNeutralTrading;
