import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconHandOff extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconHandOff extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconHandOff` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconHandOffElement extends WppElement<Components.WppIconHandOff> {
    }
}
/**
 * WppIconHandOff — State=Off (Hand) icon (Figma State=Off (Hand)).
 *
 * Figma: node 15501:1976 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconHandOff: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconHandOffElement> & import("react").RefAttributes<HTMLWppIconHandOffElement>>;
export default WppIconHandOff;
