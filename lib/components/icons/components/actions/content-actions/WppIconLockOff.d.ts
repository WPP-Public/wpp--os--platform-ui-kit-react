import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconLockOff extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconLockOff extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconLockOff` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconLockOffElement extends WppElement<Components.WppIconLockOff> {
    }
}
/**
 * WppIconLockOff — State=Off (Lock) icon (Figma State=Off (Lock)).
 *
 * Figma: node 15501:1918 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconLockOff: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconLockOffElement> & import("react").RefAttributes<HTMLWppIconLockOffElement>>;
export default WppIconLockOff;
