import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconHub extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconHub extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconHub` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconHubElement extends WppElement<Components.WppIconHub> {
    }
}
/**
 * WppIconHub — Hub icon (Figma Hub).
 *
 * Figma: node 20562:110 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconHub: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconHubElement> & import("react").RefAttributes<HTMLWppIconHubElement>>;
export default WppIconHub;
