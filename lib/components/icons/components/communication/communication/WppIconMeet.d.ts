import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconMeet extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconMeet extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconMeet` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconMeetElement extends WppElement<Components.WppIconMeet> {
    }
}
/**
 * WppIconMeet — Meet icon (Figma Meet).
 *
 * Figma: node 15501:1444 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconMeet: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconMeetElement> & import("react").RefAttributes<HTMLWppIconMeetElement>>;
export default WppIconMeet;
