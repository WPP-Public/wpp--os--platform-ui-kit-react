import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconWrapOff extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconWrapOff extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconWrapOff` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconWrapOffElement extends WppElement<Components.WppIconWrapOff> {
    }
}
/**
 * WppIconWrapOff — State=Off icon (Figma State=Off).
 *
 * Figma: node 15501:641 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconWrapOff: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconWrapOffElement> & import("react").RefAttributes<HTMLWppIconWrapOffElement>>;
export default WppIconWrapOff;
