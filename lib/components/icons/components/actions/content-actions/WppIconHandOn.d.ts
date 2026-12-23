import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconHandOn extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconHandOn extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconHandOn` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconHandOnElement extends WppElement<Components.WppIconHandOn> {
    }
}
/**
 * WppIconHandOn — State=On (Hand) icon (Figma State=On (Hand)).
 *
 * Figma: node 15501:1974 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconHandOn: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconHandOnElement> & import("react").RefAttributes<HTMLWppIconHandOnElement>>;
export default WppIconHandOn;
