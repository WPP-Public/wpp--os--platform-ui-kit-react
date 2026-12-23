import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSocialMedia extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSocialMedia extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSocialMedia` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSocialMediaElement extends WppElement<Components.WppIconSocialMedia> {
    }
}
/**
 * WppIconSocialMedia — Social Media icon (Figma Social Media).
 *
 * Figma: node 16344:1979 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSocialMedia: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSocialMediaElement> & import("react").RefAttributes<HTMLWppIconSocialMediaElement>>;
export default WppIconSocialMedia;
