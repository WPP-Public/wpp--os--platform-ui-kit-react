import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTranslate extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTranslate extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTranslate` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTranslateElement extends WppElement<Components.WppIconTranslate> {
    }
}
/**
 * WppIconTranslate — Translate icon (Figma Translate).
 *
 * Figma: node 15501:1705 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTranslate: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTranslateElement> & import("react").RefAttributes<HTMLWppIconTranslateElement>>;
export default WppIconTranslate;
