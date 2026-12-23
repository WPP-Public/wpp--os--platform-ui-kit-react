import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconLikeOn extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconLikeOn extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconLikeOn` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconLikeOnElement extends WppElement<Components.WppIconLikeOn> {
    }
}
/**
 * WppIconLikeOn — Like - the filled heart, named like-on (Figma names it Selected=Off) (Figma Like, Selected=Off).
 *
 * Figma: node 15501:1965 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconLikeOn: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconLikeOnElement> & import("react").RefAttributes<HTMLWppIconLikeOnElement>>;
export default WppIconLikeOn;
