import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTrash extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTrash extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTrash` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTrashElement extends WppElement<Components.WppIconTrash> {
    }
}
/**
 * WppIconTrash — Trash / Remove / Delete icon.
 *
 * Figma: node 15501:1776 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions / Content Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTrash: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTrashElement> & import("react").RefAttributes<HTMLWppIconTrashElement>>;
export default WppIconTrash;
