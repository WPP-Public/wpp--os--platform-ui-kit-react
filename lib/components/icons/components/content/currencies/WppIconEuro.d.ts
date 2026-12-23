import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconEuro extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconEuro extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconEuro` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconEuroElement extends WppElement<Components.WppIconEuro> {
    }
}
/**
 * WppIconEuro — Euro icon (Figma Euro).
 *
 * Figma: node 16344:1961 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconEuro: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconEuroElement> & import("react").RefAttributes<HTMLWppIconEuroElement>>;
export default WppIconEuro;
