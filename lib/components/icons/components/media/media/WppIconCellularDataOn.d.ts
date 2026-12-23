import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCellularDataOn extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCellularDataOn extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCellularDataOn` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCellularDataOnElement extends WppElement<Components.WppIconCellularDataOn> {
    }
}
/**
 * WppIconCellularDataOn — Cellular Data , State=On icon (Figma Cellular Data , State=On).
 *
 * Figma: node 15501:407 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCellularDataOn: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCellularDataOnElement> & import("react").RefAttributes<HTMLWppIconCellularDataOnElement>>;
export default WppIconCellularDataOn;
