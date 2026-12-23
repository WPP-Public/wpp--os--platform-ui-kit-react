import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconImport extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconImport extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconImport` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconImportElement extends WppElement<Components.WppIconImport> {
    }
}
/**
 * WppIconImport — Import / Upload icon.
 *
 * Figma: node 15501:1617 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content & Data actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconImport: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconImportElement> & import("react").RefAttributes<HTMLWppIconImportElement>>;
export default WppIconImport;
