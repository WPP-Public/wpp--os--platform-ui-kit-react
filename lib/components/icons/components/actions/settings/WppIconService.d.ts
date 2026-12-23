import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconService extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconService extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconService` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconServiceElement extends WppElement<Components.WppIconService> {
    }
}
/**
 * WppIconService — Service icon (Figma Service).
 *
 * Figma: node 15501:1830 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconService: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconServiceElement> & import("react").RefAttributes<HTMLWppIconServiceElement>>;
export default WppIconService;
