import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconMailCopy extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconMailCopy extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconMailCopy` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconMailCopyElement extends WppElement<Components.WppIconMailCopy> {
    }
}
/**
 * WppIconMailCopy — Mail Copy icon (Figma Mail Copy).
 *
 * Figma: node 15501:1407 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconMailCopy: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconMailCopyElement> & import("react").RefAttributes<HTMLWppIconMailCopyElement>>;
export default WppIconMailCopy;
