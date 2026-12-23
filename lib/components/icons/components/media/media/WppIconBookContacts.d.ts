import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBookContacts extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBookContacts extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBookContacts` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBookContactsElement extends WppElement<Components.WppIconBookContacts> {
    }
}
/**
 * WppIconBookContacts — Book Contacts icon (Figma Book Contacts).
 *
 * Figma: node 15501:343 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBookContacts: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBookContactsElement> & import("react").RefAttributes<HTMLWppIconBookContactsElement>>;
export default WppIconBookContacts;
