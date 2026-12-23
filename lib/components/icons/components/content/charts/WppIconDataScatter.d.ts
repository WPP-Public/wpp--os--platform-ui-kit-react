import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDataScatter extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconDataScatter extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconDataScatter` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDataScatterElement extends WppElement<Components.WppIconDataScatter> {
    }
}
/**
 * WppIconDataScatter — Data Scatter icon (Figma Data Scatter).
 *
 * Figma: node 15501:1135 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDataScatter: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconDataScatterElement> & import("react").RefAttributes<HTMLWppIconDataScatterElement>>;
export default WppIconDataScatter;
