import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconMap extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconMap extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconMap` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconMapElement extends WppElement<Components.WppIconMap> {
    }
}
/**
 * WppIconMap — Map icon (Figma Map).
 *
 * Figma: node 15501:961 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconMap: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconMapElement> & import("react").RefAttributes<HTMLWppIconMapElement>>;
export default WppIconMap;
