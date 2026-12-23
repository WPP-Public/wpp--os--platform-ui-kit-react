import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconScan extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconScan extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconScan` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconScanElement extends WppElement<Components.WppIconScan> {
    }
}
/**
 * WppIconScan — Scan icon (Figma Scan).
 *
 * Figma: node 15501:1713 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconScan: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconScanElement> & import("react").RefAttributes<HTMLWppIconScanElement>>;
export default WppIconScan;
