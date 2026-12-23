import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconFileZip extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconFileZip extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconFileZip` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconFileZipElement extends WppElement<Components.WppIconFileZip> {
    }
}
/**
 * WppIconFileZip - Zip / Compressed archive folder icon (Figma: Zip).
 *
 * Figma: node 15501:1001 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content / Files
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconFileZip: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconFileZipElement> & import("react").RefAttributes<HTMLWppIconFileZipElement>>;
export default WppIconFileZip;
