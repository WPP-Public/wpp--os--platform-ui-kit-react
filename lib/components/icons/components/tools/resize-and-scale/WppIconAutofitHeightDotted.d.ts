import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconAutofitHeightDotted extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconAutofitHeightDotted extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconAutofitHeightDotted` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconAutofitHeightDottedElement extends WppElement<Components.WppIconAutofitHeightDotted> {
    }
}
/**
 * WppIconAutofitHeightDotted — Type=Height Dotted icon (Figma Type=Height Dotted).
 *
 * Figma: node 15501:619 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconAutofitHeightDotted: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconAutofitHeightDottedElement> & import("react").RefAttributes<HTMLWppIconAutofitHeightDottedElement>>;
export default WppIconAutofitHeightDotted;
