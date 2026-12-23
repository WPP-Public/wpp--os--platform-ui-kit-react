import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconEdit extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconEdit extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconEdit` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconEditElement extends WppElement<Components.WppIconEdit> {
    }
}
/**
 * WppIconEdit - Edit / Create / Pen / Pencil / New / Draw icon: a pencil.
 *
 * Figma: node 15501:1656 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content & Data actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconEdit: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconEditElement> & import("react").RefAttributes<HTMLWppIconEditElement>>;
export default WppIconEdit;
