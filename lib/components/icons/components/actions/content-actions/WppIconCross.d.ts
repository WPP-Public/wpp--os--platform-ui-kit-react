import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCross extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCross extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCross` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCrossElement extends WppElement<Components.WppIconCross> {
    }
}
/**
 * WppIconCross — `wpp-icon-cross`, a cross (×), the dismiss icon components render.
 *
 * Its artwork is path for path the same as `wpp-icon-close`'s, so it is drawn as
 * `WppIconClose` is — Figma: node 15501:1755 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions / Content Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCross: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCrossElement> & import("react").RefAttributes<HTMLWppIconCrossElement>>;
export default WppIconCross;
