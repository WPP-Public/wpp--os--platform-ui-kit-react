import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconAutofitWidth extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconAutofitWidth extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconAutofitWidth` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconAutofitWidthElement extends WppElement<Components.WppIconAutofitWidth> {
    }
}
/**
 * WppIconAutofitWidth — Type=Width icon (Figma Type=Width).
 *
 * Figma: node 15501:621 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconAutofitWidth: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconAutofitWidthElement> & import("react").RefAttributes<HTMLWppIconAutofitWidthElement>>;
export default WppIconAutofitWidth;
