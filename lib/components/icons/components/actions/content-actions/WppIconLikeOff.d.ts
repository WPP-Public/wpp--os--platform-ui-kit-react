import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconLikeOff extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconLikeOff extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconLikeOff` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconLikeOffElement extends WppElement<Components.WppIconLikeOff> {
    }
}
/**
 * WppIconLikeOff — Like - the outline heart, named like-off (Figma names it Selected=On) (Figma Like, Selected=On).
 *
 * Figma: node 15501:1963 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconLikeOff: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconLikeOffElement> & import("react").RefAttributes<HTMLWppIconLikeOffElement>>;
export default WppIconLikeOff;
