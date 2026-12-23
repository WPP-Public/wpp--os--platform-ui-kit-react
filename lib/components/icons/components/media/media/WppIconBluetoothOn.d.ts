import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBluetoothOn extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBluetoothOn extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBluetoothOn` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBluetoothOnElement extends WppElement<Components.WppIconBluetoothOn> {
    }
}
/**
 * WppIconBluetoothOn — Bluetooth, State=On icon (Figma Bluetooth, State=On).
 *
 * Figma: node 15501:439 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBluetoothOn: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBluetoothOnElement> & import("react").RefAttributes<HTMLWppIconBluetoothOnElement>>;
export default WppIconBluetoothOn;
