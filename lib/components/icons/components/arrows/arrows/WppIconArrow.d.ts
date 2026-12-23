import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconWithDirectionElementMembers, WppIconWithDirectionOwnProps, WppIconWithDirectionProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconArrow extends WppIconWithDirectionOwnProps<'WppIconArrow'> {
        }
    }
    namespace Components {
        interface WppIconArrow extends WppIconWithDirectionElementMembers<'WppIconArrow'> {
        }
    }
}
declare global {
    /** What a `WppIconArrow` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconArrowElement extends WppElement<Components.WppIconArrow> {
    }
}
/**
 * WppIconArrow — Arrow / Direction / Back / Forward / Up / Down icon.
 *
 * Its four direction paths are the released artwork, verbatim. Not yet read from Figma (Arrows → Arrows in [DS] Icons & Images, file 1kCWq79o2wim5WB6xIpoYA).
 * Category: Arrows
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconArrow: import("react").ForwardRefExoticComponent<WppIconWithDirectionProps<"WppIconArrow", HTMLWppIconArrowElement> & import("react").RefAttributes<HTMLWppIconArrowElement>>;
export default WppIconArrow;
