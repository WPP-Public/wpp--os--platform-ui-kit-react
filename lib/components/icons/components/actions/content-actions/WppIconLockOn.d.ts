import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconLockOn extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconLockOn extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconLockOn` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconLockOnElement extends WppElement<Components.WppIconLockOn> {
    }
}
/**
 * WppIconLockOn — State=On (Lock) icon (Figma State=On (Lock)).
 *
 * Figma: node 15501:1914 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconLockOn: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconLockOnElement> & import("react").RefAttributes<HTMLWppIconLockOnElement>>;
export default WppIconLockOn;
