import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBarChart extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBarChart extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBarChart` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBarChartElement extends WppElement<Components.WppIconBarChart> {
    }
}
/**
 * WppIconBarChart — Bar Chart icon (Figma Bar Chart).
 *
 * Figma: node 15501:1090 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBarChart: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBarChartElement> & import("react").RefAttributes<HTMLWppIconBarChartElement>>;
export default WppIconBarChart;
