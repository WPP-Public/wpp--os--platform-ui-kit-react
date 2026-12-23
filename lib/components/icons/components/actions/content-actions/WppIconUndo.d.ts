import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconUndo extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconUndo extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconUndo` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconUndoElement extends WppElement<Components.WppIconUndo> {
    }
}
/**
 * WppIconUndo — Undo icon.
 *
 * Figma: node 17848:176 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions / Content Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconUndo: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconUndoElement> & import("react").RefAttributes<HTMLWppIconUndoElement>>;
export default WppIconUndo;
