import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTv extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTv extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTv` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTvElement extends WppElement<Components.WppIconTv> {
    }
}
/**
 * WppIconTv — TV icon (Figma TV).
 *
 * Figma: node 16344:1975 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTv: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTvElement> & import("react").RefAttributes<HTMLWppIconTvElement>>;
export default WppIconTv;
