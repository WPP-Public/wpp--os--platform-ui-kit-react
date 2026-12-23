import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconArchiveMultiple extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconArchiveMultiple extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconArchiveMultiple` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconArchiveMultipleElement extends WppElement<Components.WppIconArchiveMultiple> {
    }
}
/**
 * WppIconArchiveMultiple — Archive Multiple icon (Figma Archive Multiple).
 *
 * Figma: node 15501:1693 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconArchiveMultiple: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconArchiveMultipleElement> & import("react").RefAttributes<HTMLWppIconArchiveMultipleElement>>;
export default WppIconArchiveMultiple;
