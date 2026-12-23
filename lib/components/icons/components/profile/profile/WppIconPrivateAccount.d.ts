import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconPrivateAccount extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconPrivateAccount extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconPrivateAccount` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconPrivateAccountElement extends WppElement<Components.WppIconPrivateAccount> {
    }
}
/**
 * WppIconPrivateAccount — Privat Account icon (Figma Privat Account).
 *
 * Figma: node 15501:219 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Profile
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconPrivateAccount: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconPrivateAccountElement> & import("react").RefAttributes<HTMLWppIconPrivateAccountElement>>;
export default WppIconPrivateAccount;
