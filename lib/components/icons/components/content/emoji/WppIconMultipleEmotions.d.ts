import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconMultipleEmotions extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconMultipleEmotions extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconMultipleEmotions` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconMultipleEmotionsElement extends WppElement<Components.WppIconMultipleEmotions> {
    }
}
/**
 * WppIconMultipleEmotions — Multiple Emotions icon (Figma Multiple Emotions).
 *
 * Figma: node 15501:1306 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconMultipleEmotions: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconMultipleEmotionsElement> & import("react").RefAttributes<HTMLWppIconMultipleEmotionsElement>>;
export default WppIconMultipleEmotions;
