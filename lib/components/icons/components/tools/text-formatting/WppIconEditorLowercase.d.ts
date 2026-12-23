import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconEditorLowercase extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconEditorLowercase extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconEditorLowercase` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconEditorLowercaseElement extends WppElement<Components.WppIconEditorLowercase> {
    }
}
/**
 * WppIconEditorLowercase — Lowercase icon (Figma Lowercase).
 *
 * Figma: node 15501:558 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconEditorLowercase: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconEditorLowercaseElement> & import("react").RefAttributes<HTMLWppIconEditorLowercaseElement>>;
export default WppIconEditorLowercase;
