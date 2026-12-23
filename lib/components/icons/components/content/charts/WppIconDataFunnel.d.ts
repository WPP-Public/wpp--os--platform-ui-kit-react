import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDataFunnel extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconDataFunnel extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconDataFunnel` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDataFunnelElement extends WppElement<Components.WppIconDataFunnel> {
    }
}
/**
 * WppIconDataFunnel — Data Funnel icon (Figma Data Funnel).
 *
 * Figma: node 15501:1123 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDataFunnel: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconDataFunnelElement> & import("react").RefAttributes<HTMLWppIconDataFunnelElement>>;
export default WppIconDataFunnel;
