import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconPaste extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconPaste extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconPaste` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconPasteElement extends WppElement<Components.WppIconPaste> {
    }
}
/**
 * WppIconPaste — Paste icon (Figma Paste).
 *
 * Figma: node 15501:1652 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconPaste: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconPasteElement> & import("react").RefAttributes<HTMLWppIconPasteElement>>;
export default WppIconPaste;
