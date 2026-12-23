import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconAdd extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconAdd extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconAdd` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconAddElement extends WppElement<Components.WppIconAdd> {
    }
}
/**
 * WppIconAdd — Add / Plus / Create / New icon.
 *
 * Figma: node 15501:1747 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions / Content Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconAdd: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconAddElement> & import("react").RefAttributes<HTMLWppIconAddElement>>;
export default WppIconAdd;
