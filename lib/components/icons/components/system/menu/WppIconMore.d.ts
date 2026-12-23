import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconWithDirectionElementMembers, WppIconWithDirectionOwnProps, WppIconWithDirectionProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconMore extends WppIconWithDirectionOwnProps<'WppIconMore'> {
        }
    }
    namespace Components {
        interface WppIconMore extends WppIconWithDirectionElementMembers<'WppIconMore'> {
        }
    }
}
declare global {
    /** What a `WppIconMore` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconMoreElement extends WppElement<Components.WppIconMore> {
    }
}
/**
 * WppIconMore — three-dot overflow/more-actions icon.
 *
 * Figma: node 15501:119 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: System / Menu
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 *
 * Supports a `direction` prop: `'horizontal'` (default) renders three dots in a row;
 * `'vertical'` rotates them to a column (90° rotation around the icon centre).
 *
 * Note: the Figma System node (15501:114) contains only the horizontal variant.
 * The vertical variant is derived by rotating 90° around the icon centre (10 10),
 * consistent with the approach used for WppIconChevron.
 */
export declare const WppIconMore: import("react").ForwardRefExoticComponent<WppIconWithDirectionProps<"WppIconMore", HTMLWppIconMoreElement> & import("react").RefAttributes<HTMLWppIconMoreElement>>;
export default WppIconMore;
