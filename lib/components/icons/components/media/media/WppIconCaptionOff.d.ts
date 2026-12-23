import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCaptionOff extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCaptionOff extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCaptionOff` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCaptionOffElement extends WppElement<Components.WppIconCaptionOff> {
    }
}
/**
 * WppIconCaptionOff — Caption, State=off icon (Figma Caption, State=off).
 *
 * Figma: node 15501:452 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCaptionOff: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCaptionOffElement> & import("react").RefAttributes<HTMLWppIconCaptionOffElement>>;
export default WppIconCaptionOff;
