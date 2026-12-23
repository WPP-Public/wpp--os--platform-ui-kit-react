import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconEyeOff extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconEyeOff extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconEyeOff` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconEyeOffElement extends WppElement<Components.WppIconEyeOff> {
    }
}
/**
 * WppIconEyeOff — State=Off (Eye) icon (Figma State=Off (Eye)).
 *
 * Figma: node 15501:1931 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconEyeOff: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconEyeOffElement> & import("react").RefAttributes<HTMLWppIconEyeOffElement>>;
export default WppIconEyeOff;
