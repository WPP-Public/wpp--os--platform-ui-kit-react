import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTableLink extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTableLink extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTableLink` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTableLinkElement extends WppElement<Components.WppIconTableLink> {
    }
}
/**
 * WppIconTableLink — Table Link icon (Figma Table Link).
 *
 * Figma: node 15501:1187 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTableLink: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTableLinkElement> & import("react").RefAttributes<HTMLWppIconTableLinkElement>>;
export default WppIconTableLink;
