import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconRewind extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconRewind extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconRewind` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconRewindElement extends WppElement<Components.WppIconRewind> {
    }
}
/**
 * WppIconRewind — Rewind icon (Figma Rewind).
 *
 * Figma: node 31533:119 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconRewind: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconRewindElement> & import("react").RefAttributes<HTMLWppIconRewindElement>>;
export default WppIconRewind;
