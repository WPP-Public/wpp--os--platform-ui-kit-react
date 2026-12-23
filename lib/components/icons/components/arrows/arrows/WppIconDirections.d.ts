import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconWithDirectionElementMembers, WppIconWithDirectionOwnProps, WppIconWithDirectionProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDirections extends WppIconWithDirectionOwnProps<'WppIconDirections'> {
        }
    }
    namespace Components {
        interface WppIconDirections extends WppIconWithDirectionElementMembers<'WppIconDirections'> {
        }
    }
}
declare global {
    /** What a `WppIconDirections` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDirectionsElement extends WppElement<Components.WppIconDirections> {
    }
}
/**
 * WppIconDirections — Directions icon (Figma Directions), one variant per `direction`.
 *
 * Figma: node 15501:1540 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Arrows
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDirections: import("react").ForwardRefExoticComponent<WppIconWithDirectionProps<"WppIconDirections", HTMLWppIconDirectionsElement> & import("react").RefAttributes<HTMLWppIconDirectionsElement>>;
export default WppIconDirections;
