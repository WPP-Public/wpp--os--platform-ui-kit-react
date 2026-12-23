import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconUnlink extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconUnlink extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconUnlink` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconUnlinkElement extends WppElement<Components.WppIconUnlink> {
    }
}
/**
 * WppIconUnlink — Unlink icon (Figma Unlink).
 *
 * Figma: node 21244:213 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconUnlink: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconUnlinkElement> & import("react").RefAttributes<HTMLWppIconUnlinkElement>>;
export default WppIconUnlink;
