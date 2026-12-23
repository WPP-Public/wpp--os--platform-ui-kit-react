import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSubscribe extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSubscribe extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSubscribe` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSubscribeElement extends WppElement<Components.WppIconSubscribe> {
    }
}
/**
 * WppIconSubscribe — Subscribe / Add to mailing list / Follow icon.
 *
 * Figma: node 15501:1423 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSubscribe: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSubscribeElement> & import("react").RefAttributes<HTMLWppIconSubscribeElement>>;
export default WppIconSubscribe;
