import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconMailOff extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconMailOff extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconMailOff` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconMailOffElement extends WppElement<Components.WppIconMailOff> {
    }
}
/**
 * WppIconMailOff — Mail, State=Off icon (Figma Mail, State=Off).
 *
 * Figma: node 15501:1479 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconMailOff: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconMailOffElement> & import("react").RefAttributes<HTMLWppIconMailOffElement>>;
export default WppIconMailOff;
