import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCodeView extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCodeView extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCodeView` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCodeViewElement extends WppElement<Components.WppIconCodeView> {
    }
}
/**
 * WppIconCodeView — Code icon (Figma Code).
 *
 * Figma: node 15501:550 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCodeView: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCodeViewElement> & import("react").RefAttributes<HTMLWppIconCodeViewElement>>;
export default WppIconCodeView;
