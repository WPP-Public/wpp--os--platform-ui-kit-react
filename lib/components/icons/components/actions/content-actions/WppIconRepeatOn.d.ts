import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconRepeatOn extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconRepeatOn extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconRepeatOn` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconRepeatOnElement extends WppElement<Components.WppIconRepeatOn> {
    }
}
/**
 * WppIconRepeatOn — State=On (Repeat) icon (Figma State=On (Repeat)).
 *
 * Figma: node 15501:1892 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconRepeatOn: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconRepeatOnElement> & import("react").RefAttributes<HTMLWppIconRepeatOnElement>>;
export default WppIconRepeatOn;
