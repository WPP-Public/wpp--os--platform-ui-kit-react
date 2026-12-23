import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDataLine extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconDataLine extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconDataLine` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDataLineElement extends WppElement<Components.WppIconDataLine> {
    }
}
/**
 * WppIconDataLine — Data Line icon (Figma Data Line).
 *
 * Figma: node 15501:1131 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDataLine: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconDataLineElement> & import("react").RefAttributes<HTMLWppIconDataLineElement>>;
export default WppIconDataLine;
