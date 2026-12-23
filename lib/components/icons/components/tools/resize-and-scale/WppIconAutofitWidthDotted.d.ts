import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconAutofitWidthDotted extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconAutofitWidthDotted extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconAutofitWidthDotted` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconAutofitWidthDottedElement extends WppElement<Components.WppIconAutofitWidthDotted> {
    }
}
/**
 * WppIconAutofitWidthDotted — Type=Width Dotted icon (Figma Type=Width Dotted).
 *
 * Figma: node 15501:623 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconAutofitWidthDotted: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconAutofitWidthDottedElement> & import("react").RefAttributes<HTMLWppIconAutofitWidthDottedElement>>;
export default WppIconAutofitWidthDotted;
