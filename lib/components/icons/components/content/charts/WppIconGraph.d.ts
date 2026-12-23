import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconGraph extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconGraph extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconGraph` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconGraphElement extends WppElement<Components.WppIconGraph> {
    }
}
/**
 * WppIconGraph — Graph icon (Figma Graph).
 *
 * Figma: node 15501:1110 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconGraph: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconGraphElement> & import("react").RefAttributes<HTMLWppIconGraphElement>>;
export default WppIconGraph;
