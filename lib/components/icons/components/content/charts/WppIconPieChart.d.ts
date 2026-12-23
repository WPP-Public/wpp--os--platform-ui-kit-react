import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconPieChart extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconPieChart extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconPieChart` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconPieChartElement extends WppElement<Components.WppIconPieChart> {
    }
}
/**
 * WppIconPieChart — Pie Chart icon (Figma Pie Chart).
 *
 * Figma: node 15501:1086 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconPieChart: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconPieChartElement> & import("react").RefAttributes<HTMLWppIconPieChartElement>>;
export default WppIconPieChart;
