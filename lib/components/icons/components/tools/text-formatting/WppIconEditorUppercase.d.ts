import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconEditorUppercase extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconEditorUppercase extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconEditorUppercase` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconEditorUppercaseElement extends WppElement<Components.WppIconEditorUppercase> {
    }
}
/**
 * WppIconEditorUppercase — Uppercase icon (Figma Uppercase).
 *
 * Figma: node 15501:566 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconEditorUppercase: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconEditorUppercaseElement> & import("react").RefAttributes<HTMLWppIconEditorUppercaseElement>>;
export default WppIconEditorUppercase;
