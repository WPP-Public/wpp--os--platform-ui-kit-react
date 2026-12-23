import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTableDefault extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTableDefault extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTableDefault` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTableDefaultElement extends WppElement<Components.WppIconTableDefault> {
    }
}
/**
 * WppIconTableDefault — Table Default icon (Figma Table Default).
 *
 * Figma: node 15501:1171 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTableDefault: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTableDefaultElement> & import("react").RefAttributes<HTMLWppIconTableDefaultElement>>;
export default WppIconTableDefault;
