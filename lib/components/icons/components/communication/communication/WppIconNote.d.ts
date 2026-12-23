import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconNote extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconNote extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconNote` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconNoteElement extends WppElement<Components.WppIconNote> {
    }
}
/**
 * WppIconNote — Note icon (Figma Note).
 *
 * Figma: node 15501:1448 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconNote: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconNoteElement> & import("react").RefAttributes<HTMLWppIconNoteElement>>;
export default WppIconNote;
