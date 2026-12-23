import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconKeyboard extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconKeyboard extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconKeyboard` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconKeyboardElement extends WppElement<Components.WppIconKeyboard> {
    }
}
/**
 * WppIconKeyboard — Keyboard icon (Figma Keyboard).
 *
 * Figma: node 15501:936 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconKeyboard: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconKeyboardElement> & import("react").RefAttributes<HTMLWppIconKeyboardElement>>;
export default WppIconKeyboard;
