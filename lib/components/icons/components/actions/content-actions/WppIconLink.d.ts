import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconLink extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconLink extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconLink` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconLinkElement extends WppElement<Components.WppIconLink> {
    }
}
/**
 * WppIconLink — Link icon (Figma Link).
 *
 * Figma: node 15501:1672 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconLink: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconLinkElement> & import("react").RefAttributes<HTMLWppIconLinkElement>>;
export default WppIconLink;
