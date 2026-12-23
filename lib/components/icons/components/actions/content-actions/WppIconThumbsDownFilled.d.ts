import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconThumbsDownFilled extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconThumbsDownFilled extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconThumbsDownFilled` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconThumbsDownFilledElement extends WppElement<Components.WppIconThumbsDownFilled> {
    }
}
/**
 * WppIconThumbsDownFilled — Thumbs down / Dislike (filled/selected) icon.
 *
 * Figma: node 24526:85 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions / Content Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconThumbsDownFilled: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconThumbsDownFilledElement> & import("react").RefAttributes<HTMLWppIconThumbsDownFilledElement>>;
export default WppIconThumbsDownFilled;
