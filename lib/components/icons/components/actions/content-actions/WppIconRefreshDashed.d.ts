import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconRefreshDashed extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconRefreshDashed extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconRefreshDashed` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconRefreshDashedElement extends WppElement<Components.WppIconRefreshDashed> {
    }
}
/**
 * WppIconRefreshDashed — Refresh / Reload (dashed ring) icon.
 *
 * Figma: node 15501:2009 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions / Content Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconRefreshDashed: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconRefreshDashedElement> & import("react").RefAttributes<HTMLWppIconRefreshDashedElement>>;
export default WppIconRefreshDashed;
