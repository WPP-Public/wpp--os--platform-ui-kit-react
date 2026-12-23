import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconThumbsUpFilled extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconThumbsUpFilled extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconThumbsUpFilled` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconThumbsUpFilledElement extends WppElement<Components.WppIconThumbsUpFilled> {
    }
}
/**
 * WppIconThumbsUpFilled — Thumbs up / Like / Favourite (filled/selected) icon.
 *
 * Figma: node 24526:72 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions / Content Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconThumbsUpFilled: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconThumbsUpFilledElement> & import("react").RefAttributes<HTMLWppIconThumbsUpFilledElement>>;
export default WppIconThumbsUpFilled;
