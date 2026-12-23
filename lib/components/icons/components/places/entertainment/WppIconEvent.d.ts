import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconEvent extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconEvent extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconEvent` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconEventElement extends WppElement<Components.WppIconEvent> {
    }
}
/**
 * WppIconEvent — Event icon (Figma Event).
 *
 * Figma: node 20316:434 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconEvent: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconEventElement> & import("react").RefAttributes<HTMLWppIconEventElement>>;
export default WppIconEvent;
