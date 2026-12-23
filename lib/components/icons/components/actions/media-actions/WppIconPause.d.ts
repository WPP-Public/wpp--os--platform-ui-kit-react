import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconPause extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconPause extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconPause` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconPauseElement extends WppElement<Components.WppIconPause> {
    }
}
/**
 * WppIconPause — Pause icon (Figma Pause).
 *
 * Figma: node 15501:1841 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconPause: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconPauseElement> & import("react").RefAttributes<HTMLWppIconPauseElement>>;
export default WppIconPause;
