import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconFile extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconFile extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconFile` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconFileElement extends WppElement<Components.WppIconFile> {
    }
}
/**
 * WppIconFile - File / Blank document icon.
 *
 * Figma: node 15501:1033 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content / Files
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconFile: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconFileElement> & import("react").RefAttributes<HTMLWppIconFileElement>>;
export default WppIconFile;
