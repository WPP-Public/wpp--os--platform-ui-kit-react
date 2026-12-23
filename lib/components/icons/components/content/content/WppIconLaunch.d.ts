import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconLaunch extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconLaunch extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconLaunch` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconLaunchElement extends WppElement<Components.WppIconLaunch> {
    }
}
/**
 * WppIconLaunch — Launch icon (Figma Launch).
 *
 * Figma: node 20682:191 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconLaunch: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconLaunchElement> & import("react").RefAttributes<HTMLWppIconLaunchElement>>;
export default WppIconLaunch;
