import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconHospital extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconHospital extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconHospital` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconHospitalElement extends WppElement<Components.WppIconHospital> {
    }
}
/**
 * WppIconHospital — Hospital icon (Figma Hospital).
 *
 * Figma: node 18278:653 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconHospital: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconHospitalElement> & import("react").RefAttributes<HTMLWppIconHospitalElement>>;
export default WppIconHospital;
