import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTableSimple extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTableSimple extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTableSimple` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTableSimpleElement extends WppElement<Components.WppIconTableSimple> {
    }
}
/**
 * WppIconTableSimple — Table Simple icon (Figma Table Simple).
 *
 * Figma: node 15501:1175 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTableSimple: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTableSimpleElement> & import("react").RefAttributes<HTMLWppIconTableSimpleElement>>;
export default WppIconTableSimple;
