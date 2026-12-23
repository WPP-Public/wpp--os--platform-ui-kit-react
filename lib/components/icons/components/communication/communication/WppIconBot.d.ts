import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBot extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBot extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBot` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBotElement extends WppElement<Components.WppIconBot> {
    }
}
/**
 * WppIconBot — Bot icon (Figma Bot).
 *
 * Figma: node 15501:1456 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBot: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBotElement> & import("react").RefAttributes<HTMLWppIconBotElement>>;
export default WppIconBot;
