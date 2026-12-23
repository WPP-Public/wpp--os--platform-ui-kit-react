import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconNeutral extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconNeutral extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconNeutral` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconNeutralElement extends WppElement<Components.WppIconNeutral> {
    }
}
/**
 * WppIconNeutral — Neutral icon (Figma Neutral).
 *
 * Figma: node 15501:1302 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconNeutral: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconNeutralElement> & import("react").RefAttributes<HTMLWppIconNeutralElement>>;
export default WppIconNeutral;
