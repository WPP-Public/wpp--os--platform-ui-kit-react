import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDownload extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconDownload extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconDownload` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDownloadElement extends WppElement<Components.WppIconDownload> {
    }
}
/**
 * WppIconDownload — Download / Save / Export icon.
 *
 * Figma: node 15501:1605 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content & Data actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDownload: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconDownloadElement> & import("react").RefAttributes<HTMLWppIconDownloadElement>>;
export default WppIconDownload;
