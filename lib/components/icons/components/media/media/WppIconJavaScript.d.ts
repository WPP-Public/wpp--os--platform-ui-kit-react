import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconJavaScript extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconJavaScript extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconJavaScript` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconJavaScriptElement extends WppElement<Components.WppIconJavaScript> {
    }
}
/**
 * WppIconJavaScript — JavaScript icon (Figma JavaScript).
 *
 * Figma: node 15501:269 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconJavaScript: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconJavaScriptElement> & import("react").RefAttributes<HTMLWppIconJavaScriptElement>>;
export default WppIconJavaScript;
