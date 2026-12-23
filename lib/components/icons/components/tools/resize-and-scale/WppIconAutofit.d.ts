import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconWithDirectionElementMembers, WppIconWithDirectionOwnProps, WppIconWithDirectionProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconAutofit extends WppIconWithDirectionOwnProps<'WppIconAutofit'> {
        }
    }
    namespace Components {
        interface WppIconAutofit extends WppIconWithDirectionElementMembers<'WppIconAutofit'> {
        }
    }
}
declare global {
    /** What a `WppIconAutofit` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconAutofitElement extends WppElement<Components.WppIconAutofit> {
    }
}
/**
 * WppIconAutofit — Type (direction) icon (Figma Type (direction)), one variant per `direction`.
 *
 * Figma: node 15501:625 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconAutofit: import("react").ForwardRefExoticComponent<WppIconWithDirectionProps<"WppIconAutofit", HTMLWppIconAutofitElement> & import("react").RefAttributes<HTMLWppIconAutofitElement>>;
export default WppIconAutofit;
