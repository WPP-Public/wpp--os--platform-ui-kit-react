import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDataTransfer extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconDataTransfer extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconDataTransfer` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDataTransferElement extends WppElement<Components.WppIconDataTransfer> {
    }
}
/**
 * WppIconDataTransfer — Data Transfer / Move / Replace / Change / Swap / Arrows icon.
 *
 * Figma: node 15501:1639 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content & Data actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDataTransfer: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconDataTransferElement> & import("react").RefAttributes<HTMLWppIconDataTransferElement>>;
export default WppIconDataTransfer;
