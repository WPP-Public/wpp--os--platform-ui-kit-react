import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSpeaker extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSpeaker extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSpeaker` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSpeakerElement extends WppElement<Components.WppIconSpeaker> {
    }
}
/**
 * WppIconSpeaker — Speaker, State=On icon (Figma Speaker, State=On).
 *
 * Figma: node 15501:472 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSpeaker: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSpeakerElement> & import("react").RefAttributes<HTMLWppIconSpeakerElement>>;
export default WppIconSpeaker;
