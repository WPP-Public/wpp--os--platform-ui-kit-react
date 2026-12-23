import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconThumbsDown extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconThumbsDown extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconThumbsDown` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconThumbsDownElement extends WppElement<Components.WppIconThumbsDown> {
    }
}
/**
 * WppIconThumbsDown — Thumbs down / Dislike (outline) icon.
 *
 * Figma: node 15501:1873 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions / Content Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconThumbsDown: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconThumbsDownElement> & import("react").RefAttributes<HTMLWppIconThumbsDownElement>>;
export default WppIconThumbsDown;
