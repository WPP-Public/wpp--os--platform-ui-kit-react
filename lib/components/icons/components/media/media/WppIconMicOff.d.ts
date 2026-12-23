import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconMicOff extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconMicOff extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconMicOff` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconMicOffElement extends WppElement<Components.WppIconMicOff> {
    }
}
/**
 * WppIconMicOff — Mic, State=Off icon (Figma Mic, State=Off).
 *
 * Figma: node 15501:430 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconMicOff: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconMicOffElement> & import("react").RefAttributes<HTMLWppIconMicOffElement>>;
export default WppIconMicOff;
