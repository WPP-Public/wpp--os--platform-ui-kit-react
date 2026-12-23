import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconWithDirectionElementMembers, WppIconWithDirectionOwnProps, WppIconWithDirectionProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconChevron extends WppIconWithDirectionOwnProps<'WppIconChevron'> {
        }
    }
    namespace Components {
        interface WppIconChevron extends WppIconWithDirectionElementMembers<'WppIconChevron'> {
        }
    }
}
declare global {
    /** What a `WppIconChevron` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconChevronElement extends WppElement<Components.WppIconChevron> {
    }
}
/**
 * WppIconChevron — Chevron / Expand / Collapse / Dropdown icon.
 *
 * Figma: component set 15501:1523 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Arrows
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconChevron: import("react").ForwardRefExoticComponent<WppIconWithDirectionProps<"WppIconChevron", HTMLWppIconChevronElement> & import("react").RefAttributes<HTMLWppIconChevronElement>>;
export default WppIconChevron;
