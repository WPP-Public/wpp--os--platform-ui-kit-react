import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDollar extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconDollar extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconDollar` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDollarElement extends WppElement<Components.WppIconDollar> {
    }
}
/**
 * WppIconDollar — Dollar icon (Figma Dollar).
 *
 * Figma: node 16344:1960 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDollar: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconDollarElement> & import("react").RefAttributes<HTMLWppIconDollarElement>>;
export default WppIconDollar;
