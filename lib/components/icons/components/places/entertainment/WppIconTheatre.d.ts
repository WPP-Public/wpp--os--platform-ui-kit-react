import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTheatre extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTheatre extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTheatre` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTheatreElement extends WppElement<Components.WppIconTheatre> {
    }
}
/**
 * WppIconTheatre — Theater icon (Figma Theater).
 *
 * Figma: node 18278:648 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTheatre: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTheatreElement> & import("react").RefAttributes<HTMLWppIconTheatreElement>>;
export default WppIconTheatre;
