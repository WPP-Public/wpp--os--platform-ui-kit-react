import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconWithDirectionElementMembers, WppIconWithDirectionOwnProps, WppIconWithDirectionProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconFlip extends WppIconWithDirectionOwnProps<'WppIconFlip'> {
        }
    }
    namespace Components {
        interface WppIconFlip extends WppIconWithDirectionElementMembers<'WppIconFlip'> {
        }
    }
}
declare global {
    /** What a `WppIconFlip` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconFlipElement extends WppElement<Components.WppIconFlip> {
    }
}
/**
 * WppIconFlip — Type (direction) icon (Figma Type (direction)), one variant per `direction`.
 *
 * Figma: node 15501:831 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconFlip: import("react").ForwardRefExoticComponent<WppIconWithDirectionProps<"WppIconFlip", HTMLWppIconFlipElement> & import("react").RefAttributes<HTMLWppIconFlipElement>>;
export default WppIconFlip;
