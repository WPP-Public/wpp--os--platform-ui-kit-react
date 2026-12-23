import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconWithDirectionElementMembers, WppIconWithDirectionOwnProps, WppIconWithDirectionProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconScaleBottom extends WppIconWithDirectionOwnProps<'WppIconScaleBottom'> {
        }
    }
    namespace Components {
        interface WppIconScaleBottom extends WppIconWithDirectionElementMembers<'WppIconScaleBottom'> {
        }
    }
}
declare global {
    /** What a `WppIconScaleBottom` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconScaleBottomElement extends WppElement<Components.WppIconScaleBottom> {
    }
}
/**
 * WppIconScaleBottom — Type (direction) icon (Figma Type (direction)), one variant per `direction`.
 *
 * Figma: node 22543:101 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconScaleBottom: import("react").ForwardRefExoticComponent<WppIconWithDirectionProps<"WppIconScaleBottom", HTMLWppIconScaleBottomElement> & import("react").RefAttributes<HTMLWppIconScaleBottomElement>>;
export default WppIconScaleBottom;
