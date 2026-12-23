import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconPharmacy extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconPharmacy extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconPharmacy` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconPharmacyElement extends WppElement<Components.WppIconPharmacy> {
    }
}
/**
 * WppIconPharmacy — Pharmacy icon (Figma Pharmacy).
 *
 * Figma: node 18278:580 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconPharmacy: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconPharmacyElement> & import("react").RefAttributes<HTMLWppIconPharmacyElement>>;
export default WppIconPharmacy;
