import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSpeakerBluetooth extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSpeakerBluetooth extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSpeakerBluetooth` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSpeakerBluetoothElement extends WppElement<Components.WppIconSpeakerBluetooth> {
    }
}
/**
 * WppIconSpeakerBluetooth — Speaker Bluetooth icon (Figma Speaker Bluetooth).
 *
 * Figma: node 15501:392 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSpeakerBluetooth: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSpeakerBluetoothElement> & import("react").RefAttributes<HTMLWppIconSpeakerBluetoothElement>>;
export default WppIconSpeakerBluetooth;
