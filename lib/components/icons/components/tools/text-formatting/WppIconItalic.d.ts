import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconItalic extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconItalic extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconItalic` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconItalicElement extends WppElement<Components.WppIconItalic> {
    }
}
/**
 * WppIconItalic — Italic icon (Figma Italic).
 *
 * Figma: node 15501:525 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconItalic: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconItalicElement> & import("react").RefAttributes<HTMLWppIconItalicElement>>;
export default WppIconItalic;
