import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBluetoothOff extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBluetoothOff extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBluetoothOff` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBluetoothOffElement extends WppElement<Components.WppIconBluetoothOff> {
    }
}
/**
 * WppIconBluetoothOff — Bluetooth, State=Off icon (Figma Bluetooth, State=Off).
 *
 * Figma: node 15501:441 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBluetoothOff: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBluetoothOffElement> & import("react").RefAttributes<HTMLWppIconBluetoothOffElement>>;
export default WppIconBluetoothOff;
