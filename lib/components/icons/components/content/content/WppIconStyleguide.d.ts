import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconStyleguide extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconStyleguide extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconStyleguide` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconStyleguideElement extends WppElement<Components.WppIconStyleguide> {
    }
}
/**
 * WppIconStyleguide — Styleguide icon (Figma Styleguide).
 *
 * Figma: node 15501:920 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconStyleguide: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconStyleguideElement> & import("react").RefAttributes<HTMLWppIconStyleguideElement>>;
export default WppIconStyleguide;
