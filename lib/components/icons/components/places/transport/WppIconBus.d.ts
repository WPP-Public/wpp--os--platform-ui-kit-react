import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBus extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBus extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBus` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBusElement extends WppElement<Components.WppIconBus> {
    }
}
/**
 * WppIconBus — Bus icon (Figma Bus).
 *
 * Figma: node 18278:686 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBus: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBusElement> & import("react").RefAttributes<HTMLWppIconBusElement>>;
export default WppIconBus;
