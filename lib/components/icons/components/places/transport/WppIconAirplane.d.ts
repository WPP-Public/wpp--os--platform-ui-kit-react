import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconAirplane extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconAirplane extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconAirplane` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconAirplaneElement extends WppElement<Components.WppIconAirplane> {
    }
}
/**
 * WppIconAirplane — Airplane icon (Figma Airplane).
 *
 * Figma: node 18278:689 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconAirplane: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconAirplaneElement> & import("react").RefAttributes<HTMLWppIconAirplaneElement>>;
export default WppIconAirplane;
