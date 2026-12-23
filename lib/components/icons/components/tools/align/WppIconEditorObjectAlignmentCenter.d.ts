import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconEditorObjectAlignmentCenter extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconEditorObjectAlignmentCenter extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconEditorObjectAlignmentCenter` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconEditorObjectAlignmentCenterElement extends WppElement<Components.WppIconEditorObjectAlignmentCenter> {
    }
}
/**
 * WppIconEditorObjectAlignmentCenter — Direction=Center icon (Figma Direction=Center).
 *
 * Figma: node 15501:698 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconEditorObjectAlignmentCenter: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconEditorObjectAlignmentCenterElement> & import("react").RefAttributes<HTMLWppIconEditorObjectAlignmentCenterElement>>;
export default WppIconEditorObjectAlignmentCenter;
