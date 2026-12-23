import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBookInformation extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBookInformation extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBookInformation` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBookInformationElement extends WppElement<Components.WppIconBookInformation> {
    }
}
/**
 * WppIconBookInformation — Book Information icon (Figma Book Information).
 *
 * Figma: node 15501:331 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBookInformation: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBookInformationElement> & import("react").RefAttributes<HTMLWppIconBookInformationElement>>;
export default WppIconBookInformation;
