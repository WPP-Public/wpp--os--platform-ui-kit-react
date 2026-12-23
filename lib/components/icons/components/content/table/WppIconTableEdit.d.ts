import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTableEdit extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTableEdit extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTableEdit` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTableEditElement extends WppElement<Components.WppIconTableEdit> {
    }
}
/**
 * WppIconTableEdit — Table Edit icon (Figma Table Edit).
 *
 * Figma: node 15501:1179 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTableEdit: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTableEditElement> & import("react").RefAttributes<HTMLWppIconTableEditElement>>;
export default WppIconTableEdit;
