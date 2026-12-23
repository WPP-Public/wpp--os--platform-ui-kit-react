import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconHdr extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconHdr extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconHdr` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconHdrElement extends WppElement<Components.WppIconHdr> {
    }
}
/**
 * WppIconHdr — HDR icon (Figma HDR).
 *
 * Figma: node 15501:253 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconHdr: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconHdrElement> & import("react").RefAttributes<HTMLWppIconHdrElement>>;
export default WppIconHdr;
