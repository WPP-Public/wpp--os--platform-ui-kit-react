import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconWrapOn extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconWrapOn extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconWrapOn` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconWrapOnElement extends WppElement<Components.WppIconWrapOn> {
    }
}
/**
 * WppIconWrapOn — State=On icon (Figma State=On).
 *
 * Figma: node 15501:639 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconWrapOn: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconWrapOnElement> & import("react").RefAttributes<HTMLWppIconWrapOnElement>>;
export default WppIconWrapOn;
