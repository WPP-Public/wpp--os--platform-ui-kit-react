import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconFingerprint extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconFingerprint extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconFingerprint` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconFingerprintElement extends WppElement<Components.WppIconFingerprint> {
    }
}
/**
 * WppIconFingerprint — Fingerprint icon (Figma Fingerprint).
 *
 * Figma: node 15501:310 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconFingerprint: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconFingerprintElement> & import("react").RefAttributes<HTMLWppIconFingerprintElement>>;
export default WppIconFingerprint;
