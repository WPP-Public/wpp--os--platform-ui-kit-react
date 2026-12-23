import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconInstagram extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconInstagram extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconInstagram` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconInstagramElement extends WppElement<Components.WppIconInstagram> {
    }
}
/**
 * WppIconInstagram — Instagram icon (Figma Instagram).
 *
 * Figma: node 31215:155 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Social
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconInstagram: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconInstagramElement> & import("react").RefAttributes<HTMLWppIconInstagramElement>>;
export default WppIconInstagram;
