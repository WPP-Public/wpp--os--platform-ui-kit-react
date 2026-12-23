import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconRepeatOff extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconRepeatOff extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconRepeatOff` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconRepeatOffElement extends WppElement<Components.WppIconRepeatOff> {
    }
}
/**
 * WppIconRepeatOff — State=Off (Repeat) icon (Figma State=Off (Repeat)).
 *
 * Figma: node 15501:1894 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconRepeatOff: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconRepeatOffElement> & import("react").RefAttributes<HTMLWppIconRepeatOffElement>>;
export default WppIconRepeatOff;
