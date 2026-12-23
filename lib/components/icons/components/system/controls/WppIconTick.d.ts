import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTick extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTick extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTick` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTickElement extends WppElement<Components.WppIconTick> {
    }
}
/**
 * WppIconTick — checkmark/tick control icon.
 *
 * Figma: node 15501:134 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: System / Controls
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTick: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTickElement> & import("react").RefAttributes<HTMLWppIconTickElement>>;
export default WppIconTick;
