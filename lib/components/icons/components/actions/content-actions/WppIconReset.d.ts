import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconReset extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconReset extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconReset` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconResetElement extends WppElement<Components.WppIconReset> {
    }
}
/**
 * WppIconReset — Reset / Restart / Undo / Return icon.
 *
 * Figma: node 15501:1995 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions / Content Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconReset: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconResetElement> & import("react").RefAttributes<HTMLWppIconResetElement>>;
export default WppIconReset;
