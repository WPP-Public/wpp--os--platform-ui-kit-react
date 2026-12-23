import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconAvailableCheckmark extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconAvailableCheckmark extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconAvailableCheckmark` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconAvailableCheckmarkElement extends WppElement<Components.WppIconAvailableCheckmark> {
    }
}
/**
 * WppIconAvailableCheckmark — Available / Success / Ok / Status / Check / Tick / Mark icon.
 *
 * Figma: node 15501:170 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Status
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconAvailableCheckmark: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconAvailableCheckmarkElement> & import("react").RefAttributes<HTMLWppIconAvailableCheckmarkElement>>;
export default WppIconAvailableCheckmark;
