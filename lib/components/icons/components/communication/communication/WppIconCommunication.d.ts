import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCommunication extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCommunication extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCommunication` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCommunicationElement extends WppElement<Components.WppIconCommunication> {
    }
}
/**
 * WppIconCommunication — Communication icon (Figma Communication).
 *
 * Figma: node 15501:1432 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCommunication: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCommunicationElement> & import("react").RefAttributes<HTMLWppIconCommunicationElement>>;
export default WppIconCommunication;
