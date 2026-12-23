import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconPlus extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconPlus extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconPlus` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconPlusElement extends WppElement<Components.WppIconPlus> {
    }
}
/**
 * WppIconPlus — Add / Create / New action icon.
 *
 * Figma: node 15501:1747 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA) - the Add icon, in its "Plus"
 * frame: the file draws no separate plus
 * Category: Actions / Content Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconPlus: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconPlusElement> & import("react").RefAttributes<HTMLWppIconPlusElement>>;
export default WppIconPlus;
