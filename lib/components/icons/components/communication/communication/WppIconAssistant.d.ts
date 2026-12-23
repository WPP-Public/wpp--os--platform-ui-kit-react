import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconAssistant extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconAssistant extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconAssistant` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconAssistantElement extends WppElement<Components.WppIconAssistant> {
    }
}
/**
 * WppIconAssistant — Assistant icon (Figma Assistant).
 *
 * Figma: node 15501:1362 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconAssistant: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconAssistantElement> & import("react").RefAttributes<HTMLWppIconAssistantElement>>;
export default WppIconAssistant;
