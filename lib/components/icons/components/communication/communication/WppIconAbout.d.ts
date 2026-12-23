import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconAbout extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconAbout extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconAbout` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconAboutElement extends WppElement<Components.WppIconAbout> {
    }
}
/**
 * WppIconAbout — About icon (Figma About).
 *
 * Figma: node 15501:1385 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconAbout: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconAboutElement> & import("react").RefAttributes<HTMLWppIconAboutElement>>;
export default WppIconAbout;
