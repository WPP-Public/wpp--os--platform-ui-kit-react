import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconVideoClip extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconVideoClip extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconVideoClip` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconVideoClipElement extends WppElement<Components.WppIconVideoClip> {
    }
}
/**
 * WppIconVideoClip - Video clip / Play media icon.
 *
 * Figma: node 15501:281 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media / Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconVideoClip: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconVideoClipElement> & import("react").RefAttributes<HTMLWppIconVideoClipElement>>;
export default WppIconVideoClip;
