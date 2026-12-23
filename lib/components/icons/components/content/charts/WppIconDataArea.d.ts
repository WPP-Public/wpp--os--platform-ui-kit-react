import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDataArea extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconDataArea extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconDataArea` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDataAreaElement extends WppElement<Components.WppIconDataArea> {
    }
}
/**
 * WppIconDataArea — Data Area icon (Figma Data Area).
 *
 * Figma: node 15501:1115 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDataArea: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconDataAreaElement> & import("react").RefAttributes<HTMLWppIconDataAreaElement>>;
export default WppIconDataArea;
