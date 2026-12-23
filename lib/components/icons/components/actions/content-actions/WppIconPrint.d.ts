import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconPrint extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconPrint extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconPrint` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconPrintElement extends WppElement<Components.WppIconPrint> {
    }
}
/**
 * WppIconPrint — Print / Paper / Document / File icon.
 *
 * Figma: node 15501:1621 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content & Data actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconPrint: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconPrintElement> & import("react").RefAttributes<HTMLWppIconPrintElement>>;
export default WppIconPrint;
