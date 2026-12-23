import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconRefresh extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconRefresh extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconRefresh` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconRefreshElement extends WppElement<Components.WppIconRefresh> {
    }
}
/**
 * WppIconRefresh — Refresh / Reload / Redo / Resume icon.
 *
 * Figma: node 15501:2007 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions / Content Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconRefresh: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconRefreshElement> & import("react").RefAttributes<HTMLWppIconRefreshElement>>;
export default WppIconRefresh;
