import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconColour extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconColour extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconColour` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconColourElement extends WppElement<Components.WppIconColour> {
    }
}
/**
 * WppIconColour — Color icon (Figma Color).
 *
 * Figma: node 15501:1726 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconColour: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconColourElement> & import("react").RefAttributes<HTMLWppIconColourElement>>;
export default WppIconColour;
