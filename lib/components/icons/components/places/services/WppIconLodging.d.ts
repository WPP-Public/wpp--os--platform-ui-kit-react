import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconLodging extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconLodging extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconLodging` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconLodgingElement extends WppElement<Components.WppIconLodging> {
    }
}
/**
 * WppIconLodging — Lodging icon (Figma Lodging).
 *
 * Figma: node 18278:611 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconLodging: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconLodgingElement> & import("react").RefAttributes<HTMLWppIconLodgingElement>>;
export default WppIconLodging;
