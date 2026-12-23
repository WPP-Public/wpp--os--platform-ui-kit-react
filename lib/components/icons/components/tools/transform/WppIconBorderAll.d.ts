import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBorderAll extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBorderAll extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBorderAll` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBorderAllElement extends WppElement<Components.WppIconBorderAll> {
    }
}
/**
 * WppIconBorderAll — Side=All icon (Figma Side=All).
 *
 * Figma: node 15501:733 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBorderAll: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBorderAllElement> & import("react").RefAttributes<HTMLWppIconBorderAllElement>>;
export default WppIconBorderAll;
