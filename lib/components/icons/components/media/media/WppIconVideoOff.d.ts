import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconVideoOff extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconVideoOff extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconVideoOff` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconVideoOffElement extends WppElement<Components.WppIconVideoOff> {
    }
}
/**
 * WppIconVideoOff — Video, State=Off icon (Figma Video, State=Off).
 *
 * Figma: node 15501:464 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconVideoOff: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconVideoOffElement> & import("react").RefAttributes<HTMLWppIconVideoOffElement>>;
export default WppIconVideoOff;
