import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconIframe extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconIframe extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconIframe` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconIframeElement extends WppElement<Components.WppIconIframe> {
    }
}
/**
 * WppIconIframe — iFrame icon (Figma iFrame).
 *
 * Figma: node 21089:865 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconIframe: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconIframeElement> & import("react").RefAttributes<HTMLWppIconIframeElement>>;
export default WppIconIframe;
