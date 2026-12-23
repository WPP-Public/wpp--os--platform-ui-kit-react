import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconWithDirectionElementMembers, WppIconWithDirectionOwnProps, WppIconWithDirectionProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconPadding extends WppIconWithDirectionOwnProps<'WppIconPadding'> {
        }
    }
    namespace Components {
        interface WppIconPadding extends WppIconWithDirectionElementMembers<'WppIconPadding'> {
        }
    }
}
declare global {
    /** What a `WppIconPadding` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconPaddingElement extends WppElement<Components.WppIconPadding> {
    }
}
/**
 * WppIconPadding — Side (direction) icon (Figma Side (direction)), one variant per `direction`.
 *
 * Figma: node 15501:759 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconPadding: import("react").ForwardRefExoticComponent<WppIconWithDirectionProps<"WppIconPadding", HTMLWppIconPaddingElement> & import("react").RefAttributes<HTMLWppIconPaddingElement>>;
export default WppIconPadding;
