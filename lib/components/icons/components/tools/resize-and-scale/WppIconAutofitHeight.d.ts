import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconAutofitHeight extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconAutofitHeight extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconAutofitHeight` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconAutofitHeightElement extends WppElement<Components.WppIconAutofitHeight> {
    }
}
/**
 * WppIconAutofitHeight — Type=Height icon (Figma Type=Height).
 *
 * Figma: node 15501:617 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconAutofitHeight: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconAutofitHeightElement> & import("react").RefAttributes<HTMLWppIconAutofitHeightElement>>;
export default WppIconAutofitHeight;
