import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDone extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconDone extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconDone` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDoneElement extends WppElement<Components.WppIconDone> {
    }
}
/**
 * WppIconDone — Done / Success / Ok / Status / Check / Tick / Mark icon (bare checkmark).
 *
 * Figma: node 15501:174 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Status
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDone: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconDoneElement> & import("react").RefAttributes<HTMLWppIconDoneElement>>;
export default WppIconDone;
