import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconRecycle extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconRecycle extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconRecycle` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconRecycleElement extends WppElement<Components.WppIconRecycle> {
    }
}
/**
 * WppIconRecycle — Recycle icon (Figma Recycle).
 *
 * Figma: node 20312:405 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconRecycle: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconRecycleElement> & import("react").RefAttributes<HTMLWppIconRecycleElement>>;
export default WppIconRecycle;
