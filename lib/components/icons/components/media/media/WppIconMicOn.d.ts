import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconMicOn extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconMicOn extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconMicOn` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconMicOnElement extends WppElement<Components.WppIconMicOn> {
    }
}
/**
 * WppIconMicOn — Mic, State=On icon (Figma Mic, State=On).
 *
 * Figma: node 15501:428 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconMicOn: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconMicOnElement> & import("react").RefAttributes<HTMLWppIconMicOnElement>>;
export default WppIconMicOn;
