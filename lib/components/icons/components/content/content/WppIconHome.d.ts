import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconHome extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconHome extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconHome` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconHomeElement extends WppElement<Components.WppIconHome> {
    }
}
/**
 * WppIconHome — Home icon (Figma Home).
 *
 * Figma: node 15501:863 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconHome: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconHomeElement> & import("react").RefAttributes<HTMLWppIconHomeElement>>;
export default WppIconHome;
