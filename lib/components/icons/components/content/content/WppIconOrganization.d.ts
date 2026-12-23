import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconOrganization extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconOrganization extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconOrganization` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconOrganizationElement extends WppElement<Components.WppIconOrganization> {
    }
}
/**
 * WppIconOrganization — Organization icon (Figma Organization).
 *
 * Figma: node 15501:932 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconOrganization: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconOrganizationElement> & import("react").RefAttributes<HTMLWppIconOrganizationElement>>;
export default WppIconOrganization;
