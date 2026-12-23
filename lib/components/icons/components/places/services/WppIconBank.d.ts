import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBank extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBank extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBank` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBankElement extends WppElement<Components.WppIconBank> {
    }
}
/**
 * WppIconBank — Bank icon (Figma Bank).
 *
 * Figma: node 18278:604 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBank: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBankElement> & import("react").RefAttributes<HTMLWppIconBankElement>>;
export default WppIconBank;
