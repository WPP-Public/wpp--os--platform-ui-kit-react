import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconWithDirectionElementMembers, WppIconWithDirectionOwnProps, WppIconWithDirectionProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDoubleChevron extends WppIconWithDirectionOwnProps<'WppIconDoubleChevron'> {
        }
    }
    namespace Components {
        interface WppIconDoubleChevron extends WppIconWithDirectionElementMembers<'WppIconDoubleChevron'> {
        }
    }
}
declare global {
    /** What a `WppIconDoubleChevron` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDoubleChevronElement extends WppElement<Components.WppIconDoubleChevron> {
    }
}
/**
 * WppIconDoubleChevron — Double Chevron icon (Figma Double Chevron), one variant per `direction`.
 *
 * Figma: node 15501:1556 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Arrows
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDoubleChevron: import("react").ForwardRefExoticComponent<WppIconWithDirectionProps<"WppIconDoubleChevron", HTMLWppIconDoubleChevronElement> & import("react").RefAttributes<HTMLWppIconDoubleChevronElement>>;
export default WppIconDoubleChevron;
