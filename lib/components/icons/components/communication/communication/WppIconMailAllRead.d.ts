import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconMailAllRead extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconMailAllRead extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconMailAllRead` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconMailAllReadElement extends WppElement<Components.WppIconMailAllRead> {
    }
}
/**
 * WppIconMailAllRead — Mail All Read icon (Figma Mail All Read).
 *
 * Figma: node 15501:1399 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconMailAllRead: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconMailAllReadElement> & import("react").RefAttributes<HTMLWppIconMailAllReadElement>>;
export default WppIconMailAllRead;
