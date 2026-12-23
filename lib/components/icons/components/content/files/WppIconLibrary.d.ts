import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconLibrary extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconLibrary extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconLibrary` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconLibraryElement extends WppElement<Components.WppIconLibrary> {
    }
}
/**
 * WppIconLibrary — Library icon (Figma Library).
 *
 * Figma: node 15501:1051 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconLibrary: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconLibraryElement> & import("react").RefAttributes<HTMLWppIconLibraryElement>>;
export default WppIconLibrary;
