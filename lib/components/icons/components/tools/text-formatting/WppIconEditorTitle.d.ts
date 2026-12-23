import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconEditorTitle extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconEditorTitle extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconEditorTitle` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconEditorTitleElement extends WppElement<Components.WppIconEditorTitle> {
    }
}
/**
 * WppIconEditorTitle — Title icon (Figma Title).
 *
 * Figma: node 15501:562 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconEditorTitle: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconEditorTitleElement> & import("react").RefAttributes<HTMLWppIconEditorTitleElement>>;
export default WppIconEditorTitle;
