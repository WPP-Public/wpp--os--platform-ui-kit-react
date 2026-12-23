import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDataSunburst extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconDataSunburst extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconDataSunburst` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDataSunburstElement extends WppElement<Components.WppIconDataSunburst> {
    }
}
/**
 * WppIconDataSunburst — Data Sunburst icon (Figma Data Sunburst).
 *
 * Figma: node 15501:1143 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDataSunburst: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconDataSunburstElement> & import("react").RefAttributes<HTMLWppIconDataSunburstElement>>;
export default WppIconDataSunburst;
