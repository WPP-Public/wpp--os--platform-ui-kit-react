import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSendOff extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSendOff extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSendOff` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSendOffElement extends WppElement<Components.WppIconSendOff> {
    }
}
/**
 * WppIconSendOff — Send icon, filled (Figma Send, Selected=On: this filled arrow is named `send-off`).
 *
 * Figma: node 20132:54 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSendOff: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSendOffElement> & import("react").RefAttributes<HTMLWppIconSendOffElement>>;
export default WppIconSendOff;
