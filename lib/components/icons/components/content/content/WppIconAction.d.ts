import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconAction extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconAction extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconAction` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconActionElement extends WppElement<Components.WppIconAction> {
    }
}
/**
 * WppIconAction — Action icon (Figma Action).
 *
 * Figma: node 21089:873 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconAction: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconActionElement> & import("react").RefAttributes<HTMLWppIconActionElement>>;
export default WppIconAction;
