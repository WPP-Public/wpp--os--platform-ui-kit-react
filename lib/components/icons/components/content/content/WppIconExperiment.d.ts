import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconExperiment extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconExperiment extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconExperiment` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconExperimentElement extends WppElement<Components.WppIconExperiment> {
    }
}
/**
 * WppIconExperiment — Experiment icon (Figma Experiment).
 *
 * Figma: node 23335:92 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconExperiment: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconExperimentElement> & import("react").RefAttributes<HTMLWppIconExperimentElement>>;
export default WppIconExperiment;
