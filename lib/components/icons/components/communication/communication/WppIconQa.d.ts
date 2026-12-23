import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconQa extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconQa extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconQa` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconQaElement extends WppElement<Components.WppIconQa> {
    }
}
/**
 * WppIconQa — Q&A icon (Figma Q&A).
 *
 * Figma: node 15501:1381 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconQa: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconQaElement> & import("react").RefAttributes<HTMLWppIconQaElement>>;
export default WppIconQa;
