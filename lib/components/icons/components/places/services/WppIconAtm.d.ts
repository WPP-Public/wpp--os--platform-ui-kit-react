import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconAtm extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconAtm extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconAtm` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconAtmElement extends WppElement<Components.WppIconAtm> {
    }
}
/**
 * WppIconAtm — ATM icon (Figma ATM).
 *
 * Figma: node 18278:607 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconAtm: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconAtmElement> & import("react").RefAttributes<HTMLWppIconAtmElement>>;
export default WppIconAtm;
