import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconPolice extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconPolice extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconPolice` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconPoliceElement extends WppElement<Components.WppIconPolice> {
    }
}
/**
 * WppIconPolice — Police icon (Figma Police).
 *
 * Figma: node 18278:658 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconPolice: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconPoliceElement> & import("react").RefAttributes<HTMLWppIconPoliceElement>>;
export default WppIconPolice;
