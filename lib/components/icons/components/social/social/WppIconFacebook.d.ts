import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconFacebook extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconFacebook extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconFacebook` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconFacebookElement extends WppElement<Components.WppIconFacebook> {
    }
}
/**
 * WppIconFacebook — Facebook icon (Figma Facebook).
 *
 * Figma: node 31215:196 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Social
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconFacebook: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconFacebookElement> & import("react").RefAttributes<HTMLWppIconFacebookElement>>;
export default WppIconFacebook;
