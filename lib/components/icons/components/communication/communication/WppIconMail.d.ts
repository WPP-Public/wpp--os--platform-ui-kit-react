import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconMail extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconMail extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconMail` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconMailElement extends WppElement<Components.WppIconMail> {
    }
}
/**
 * WppIconMail — Mail / Email / Message icon (Figma Mail, State=On).
 *
 * Figma: node 15501:1475 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconMail: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconMailElement> & import("react").RefAttributes<HTMLWppIconMailElement>>;
export default WppIconMail;
