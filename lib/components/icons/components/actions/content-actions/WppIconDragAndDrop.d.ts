import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDragAndDrop extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconDragAndDrop extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconDragAndDrop` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDragAndDropElement extends WppElement<Components.WppIconDragAndDrop> {
    }
}
/**
 * WppIconDragAndDrop — Drag and Drop icon (Figma Drag: a second name for `WppIconDrag`'s artwork).
 *
 * Figma: node 15501:1681 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions / Content Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 *
 * `color` defaults to the theme's icon colour, like every plain icon (`docs/api/README.md` §2.7, as `WppIconSort`).
 */
export declare const WppIconDragAndDrop: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconDragAndDropElement> & import("react").RefAttributes<HTMLWppIconDragAndDropElement>>;
export default WppIconDragAndDrop;
