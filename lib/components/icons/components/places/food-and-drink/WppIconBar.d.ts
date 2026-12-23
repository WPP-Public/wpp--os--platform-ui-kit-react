import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBar extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBar extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBar` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBarElement extends WppElement<Components.WppIconBar> {
    }
}
/**
 * WppIconBar — Bar icon (Figma Bar).
 *
 * Figma: node 18278:543 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBar: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBarElement> & import("react").RefAttributes<HTMLWppIconBarElement>>;
export default WppIconBar;
