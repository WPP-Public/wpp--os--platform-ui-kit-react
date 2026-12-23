import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconEditText extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconEditText extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconEditText` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconEditTextElement extends WppElement<Components.WppIconEditText> {
    }
}
/**
 * WppIconEditText — Edit Text icon (Figma Edit Text).
 *
 * Figma: node 15501:505 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconEditText: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconEditTextElement> & import("react").RefAttributes<HTMLWppIconEditTextElement>>;
export default WppIconEditText;
