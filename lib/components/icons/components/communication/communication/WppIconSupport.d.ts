import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSupport extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSupport extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSupport` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSupportElement extends WppElement<Components.WppIconSupport> {
    }
}
/**
 * WppIconSupport — Vector icon (Figma Vector).
 *
 * Figma: node 15501:1358 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSupport: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSupportElement> & import("react").RefAttributes<HTMLWppIconSupportElement>>;
export default WppIconSupport;
