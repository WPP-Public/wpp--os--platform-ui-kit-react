import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconRss extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconRss extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconRss` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconRssElement extends WppElement<Components.WppIconRss> {
    }
}
/**
 * WppIconRss — RSS icon (Figma RSS).
 *
 * Figma: node 15501:257 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconRss: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconRssElement> & import("react").RefAttributes<HTMLWppIconRssElement>>;
export default WppIconRss;
