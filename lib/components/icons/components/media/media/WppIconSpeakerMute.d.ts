import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSpeakerMute extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSpeakerMute extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSpeakerMute` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSpeakerMuteElement extends WppElement<Components.WppIconSpeakerMute> {
    }
}
/**
 * WppIconSpeakerMute — Speaker Mute icon (Figma Speaker Mute).
 *
 * Figma: node 15501:388 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSpeakerMute: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSpeakerMuteElement> & import("react").RefAttributes<HTMLWppIconSpeakerMuteElement>>;
export default WppIconSpeakerMute;
