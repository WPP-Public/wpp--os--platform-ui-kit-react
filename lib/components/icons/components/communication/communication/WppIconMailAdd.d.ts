import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconMailAdd extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconMailAdd extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconMailAdd` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconMailAddElement extends WppElement<Components.WppIconMailAdd> {
    }
}
/**
 * WppIconMailAdd — Mail Add icon (Figma Mail Add).
 *
 * Figma: node 15501:1391 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconMailAdd: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconMailAddElement> & import("react").RefAttributes<HTMLWppIconMailAddElement>>;
export default WppIconMailAdd;
