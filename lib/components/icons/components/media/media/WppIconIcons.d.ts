import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconIcons extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconIcons extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconIcons` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconIconsElement extends WppElement<Components.WppIconIcons> {
    }
}
/**
 * WppIconIcons — Icons icon (Figma Icons).
 *
 * Figma: node 15501:294 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconIcons: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconIconsElement> & import("react").RefAttributes<HTMLWppIconIconsElement>>;
export default WppIconIcons;
