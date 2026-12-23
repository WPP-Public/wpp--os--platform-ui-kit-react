import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSelectObject extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSelectObject extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSelectObject` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSelectObjectElement extends WppElement<Components.WppIconSelectObject> {
    }
}
/**
 * WppIconSelectObject — Select Object icon (Figma Select Object).
 *
 * Figma: node 15501:1697 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSelectObject: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSelectObjectElement> & import("react").RefAttributes<HTMLWppIconSelectObjectElement>>;
export default WppIconSelectObject;
