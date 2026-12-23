import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconYen extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconYen extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconYen` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconYenElement extends WppElement<Components.WppIconYen> {
    }
}
/**
 * WppIconYen — Yen icon (Figma Yen).
 *
 * Figma: node 16344:1965 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconYen: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconYenElement> & import("react").RefAttributes<HTMLWppIconYenElement>>;
export default WppIconYen;
