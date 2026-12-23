import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCinema extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCinema extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCinema` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCinemaElement extends WppElement<Components.WppIconCinema> {
    }
}
/**
 * WppIconCinema — Cinema icon (Figma Cinema).
 *
 * Figma: node 18278:644 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCinema: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCinemaElement> & import("react").RefAttributes<HTMLWppIconCinemaElement>>;
export default WppIconCinema;
