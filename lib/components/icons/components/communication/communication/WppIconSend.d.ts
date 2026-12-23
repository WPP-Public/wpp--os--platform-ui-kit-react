import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSend extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSend extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSend` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSendElement extends WppElement<Components.WppIconSend> {
    }
}
/**
 * WppIconSend — Send icon (Figma Send, Selected=Off: the outline arrow).
 *
 * Figma: node 15501:1419 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSend: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSendElement> & import("react").RefAttributes<HTMLWppIconSendElement>>;
export default WppIconSend;
