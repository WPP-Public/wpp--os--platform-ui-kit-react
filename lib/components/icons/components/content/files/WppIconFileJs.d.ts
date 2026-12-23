import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconFileJs extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconFileJs extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconFileJs` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconFileJsElement extends WppElement<Components.WppIconFileJs> {
    }
}
/**
 * WppIconFileJs — JS icon (Figma JS).
 *
 * Figma: node 15501:1013 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconFileJs: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconFileJsElement> & import("react").RefAttributes<HTMLWppIconFileJsElement>>;
export default WppIconFileJs;
