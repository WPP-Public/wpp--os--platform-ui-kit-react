import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconWithDirectionElementMembers, WppIconWithDirectionOwnProps, WppIconWithDirectionProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconRotate extends WppIconWithDirectionOwnProps<'WppIconRotate'> {
        }
    }
    namespace Components {
        interface WppIconRotate extends WppIconWithDirectionElementMembers<'WppIconRotate'> {
        }
    }
}
declare global {
    /** What a `WppIconRotate` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconRotateElement extends WppElement<Components.WppIconRotate> {
    }
}
/**
 * WppIconRotate — Type (direction) icon (Figma Type (direction)), one variant per `direction`.
 *
 * Figma: node 15501:775 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconRotate: import("react").ForwardRefExoticComponent<WppIconWithDirectionProps<"WppIconRotate", HTMLWppIconRotateElement> & import("react").RefAttributes<HTMLWppIconRotateElement>>;
export default WppIconRotate;
