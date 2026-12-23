import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconMailRead extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconMailRead extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconMailRead` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconMailReadElement extends WppElement<Components.WppIconMailRead> {
    }
}
/**
 * WppIconMailRead — Mail Read icon (Figma Mail Read).
 *
 * Figma: node 15501:1395 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconMailRead: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconMailReadElement> & import("react").RefAttributes<HTMLWppIconMailReadElement>>;
export default WppIconMailRead;
