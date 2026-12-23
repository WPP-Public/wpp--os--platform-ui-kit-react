import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconInfoMessage extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconInfoMessage extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconInfoMessage` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconInfoMessageElement extends WppElement<Components.WppIconInfoMessage> {
    }
}
/**
 * WppIconInfoMessage — Info Message / Information / Help / Hint icon.
 *
 * Figma: node 22760:70 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Status
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconInfoMessage: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconInfoMessageElement> & import("react").RefAttributes<HTMLWppIconInfoMessageElement>>;
export default WppIconInfoMessage;
