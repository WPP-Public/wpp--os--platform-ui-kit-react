import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconNewspaper extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconNewspaper extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconNewspaper` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconNewspaperElement extends WppElement<Components.WppIconNewspaper> {
    }
}
/**
 * WppIconNewspaper — Newspaper icon (Figma Newspaper).
 *
 * Figma: node 16344:1977 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconNewspaper: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconNewspaperElement> & import("react").RefAttributes<HTMLWppIconNewspaperElement>>;
export default WppIconNewspaper;
