import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDatabase extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconDatabase extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconDatabase` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDatabaseElement extends WppElement<Components.WppIconDatabase> {
    }
}
/**
 * WppIconDatabase - Database / Storage / Data source icon.
 *
 * Figma: node 15501:1164 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content / Charts
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDatabase: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconDatabaseElement> & import("react").RefAttributes<HTMLWppIconDatabaseElement>>;
export default WppIconDatabase;
