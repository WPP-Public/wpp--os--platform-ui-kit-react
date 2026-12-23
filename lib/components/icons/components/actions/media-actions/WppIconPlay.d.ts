import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconPlay extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconPlay extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconPlay` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconPlayElement extends WppElement<Components.WppIconPlay> {
    }
}
/**
 * WppIconPlay — Play icon (Figma Play).
 *
 * Figma: node 15501:1837 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconPlay: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconPlayElement> & import("react").RefAttributes<HTMLWppIconPlayElement>>;
export default WppIconPlay;
