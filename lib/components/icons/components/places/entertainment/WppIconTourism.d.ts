import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTourism extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTourism extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTourism` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTourismElement extends WppElement<Components.WppIconTourism> {
    }
}
/**
 * WppIconTourism — Tourism icon (Figma Tourism).
 *
 * Figma: node 18278:645 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTourism: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTourismElement> & import("react").RefAttributes<HTMLWppIconTourismElement>>;
export default WppIconTourism;
