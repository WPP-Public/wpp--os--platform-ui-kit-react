import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTrain extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTrain extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTrain` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTrainElement extends WppElement<Components.WppIconTrain> {
    }
}
/**
 * WppIconTrain — Train icon (Figma Train).
 *
 * Figma: node 18278:687 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTrain: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTrainElement> & import("react").RefAttributes<HTMLWppIconTrainElement>>;
export default WppIconTrain;
