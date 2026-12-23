import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSpeakerOff extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSpeakerOff extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSpeakerOff` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSpeakerOffElement extends WppElement<Components.WppIconSpeakerOff> {
    }
}
/**
 * WppIconSpeakerOff — Speaker, State=Off icon (Figma Speaker, State=Off).
 *
 * Figma: node 15501:474 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSpeakerOff: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSpeakerOffElement> & import("react").RefAttributes<HTMLWppIconSpeakerOffElement>>;
export default WppIconSpeakerOff;
