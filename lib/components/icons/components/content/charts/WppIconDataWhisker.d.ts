import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDataWhisker extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconDataWhisker extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconDataWhisker` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDataWhiskerElement extends WppElement<Components.WppIconDataWhisker> {
    }
}
/**
 * WppIconDataWhisker — Data Whisker icon (Figma Data Whisker).
 *
 * Figma: node 15501:1152 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDataWhisker: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconDataWhiskerElement> & import("react").RefAttributes<HTMLWppIconDataWhiskerElement>>;
export default WppIconDataWhisker;
