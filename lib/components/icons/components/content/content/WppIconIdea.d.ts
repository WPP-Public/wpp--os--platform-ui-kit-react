import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconIdea extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconIdea extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconIdea` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconIdeaElement extends WppElement<Components.WppIconIdea> {
    }
}
/**
 * WppIconIdea — Idea icon (Figma Idea).
 *
 * Figma: node 20689:1358 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconIdea: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconIdeaElement> & import("react").RefAttributes<HTMLWppIconIdeaElement>>;
export default WppIconIdea;
