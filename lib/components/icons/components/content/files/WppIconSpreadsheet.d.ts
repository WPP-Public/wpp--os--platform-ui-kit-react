import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSpreadsheet extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSpreadsheet extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSpreadsheet` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSpreadsheetElement extends WppElement<Components.WppIconSpreadsheet> {
    }
}
/**
 * WppIconSpreadsheet - Spreadsheet / Table file icon.
 *
 * Figma: node 20136:145 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content / Files
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSpreadsheet: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSpreadsheetElement> & import("react").RefAttributes<HTMLWppIconSpreadsheetElement>>;
export default WppIconSpreadsheet;
