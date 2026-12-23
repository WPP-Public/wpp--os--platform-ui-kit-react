import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCellularDataOff extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCellularDataOff extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCellularDataOff` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCellularDataOffElement extends WppElement<Components.WppIconCellularDataOff> {
    }
}
/**
 * WppIconCellularDataOff — Cellular Data , State=Off icon (Figma Cellular Data , State=Off).
 *
 * Figma: node 15501:409 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCellularDataOff: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCellularDataOffElement> & import("react").RefAttributes<HTMLWppIconCellularDataOffElement>>;
export default WppIconCellularDataOff;
