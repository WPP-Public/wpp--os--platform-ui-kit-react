import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconWithDirectionElementMembers, WppIconWithDirectionOwnProps, WppIconWithDirectionProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBorder extends WppIconWithDirectionOwnProps<'WppIconBorder'> {
        }
    }
    namespace Components {
        interface WppIconBorder extends WppIconWithDirectionElementMembers<'WppIconBorder'> {
        }
    }
}
declare global {
    /** What a `WppIconBorder` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBorderElement extends WppElement<Components.WppIconBorder> {
    }
}
/**
 * WppIconBorder — Side (direction) icon (Figma Side (direction)), one variant per `direction`.
 *
 * Figma: node 15501:715 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBorder: import("react").ForwardRefExoticComponent<WppIconWithDirectionProps<"WppIconBorder", HTMLWppIconBorderElement> & import("react").RefAttributes<HTMLWppIconBorderElement>>;
export default WppIconBorder;
