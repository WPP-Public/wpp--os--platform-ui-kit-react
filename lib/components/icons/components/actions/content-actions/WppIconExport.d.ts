import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconExport extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconExport extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconExport` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconExportElement extends WppElement<Components.WppIconExport> {
    }
}
/**
 * WppIconExport — Export / Save / Download icon.
 *
 * Figma: node 15501:1613 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content & Data actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconExport: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconExportElement> & import("react").RefAttributes<HTMLWppIconExportElement>>;
export default WppIconExport;
