import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconQrCode extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconQrCode extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconQrCode` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconQrCodeElement extends WppElement<Components.WppIconQrCode> {
    }
}
/**
 * WppIconQrCode — QR Code icon (Figma QR Code).
 *
 * Figma: node 15501:306 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconQrCode: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconQrCodeElement> & import("react").RefAttributes<HTMLWppIconQrCodeElement>>;
export default WppIconQrCode;
