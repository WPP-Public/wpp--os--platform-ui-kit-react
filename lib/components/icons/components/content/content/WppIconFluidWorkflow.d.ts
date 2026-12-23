import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconFluidWorkflow extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconFluidWorkflow extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconFluidWorkflow` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconFluidWorkflowElement extends WppElement<Components.WppIconFluidWorkflow> {
    }
}
/**
 * WppIconFluidWorkflow — Fluid Workflow icon (Figma Fluid Workflow).
 *
 * Figma: node 17853:149 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconFluidWorkflow: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconFluidWorkflowElement> & import("react").RefAttributes<HTMLWppIconFluidWorkflowElement>>;
export default WppIconFluidWorkflow;
