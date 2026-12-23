import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconArchive extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconArchive extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconArchive` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconArchiveElement extends WppElement<Components.WppIconArchive> {
    }
}
/**
 * WppIconArchive — Archive icon (Figma Archive).
 *
 * Figma: node 15501:1689 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconArchive: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconArchiveElement> & import("react").RefAttributes<HTMLWppIconArchiveElement>>;
export default WppIconArchive;
