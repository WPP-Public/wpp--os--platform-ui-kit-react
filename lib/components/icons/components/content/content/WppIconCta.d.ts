import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCta extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCta extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCta` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCtaElement extends WppElement<Components.WppIconCta> {
    }
}
/**
 * WppIconCta — Button icon (Figma Button).
 *
 * Figma: node 21089:883 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCta: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCtaElement> & import("react").RefAttributes<HTMLWppIconCtaElement>>;
export default WppIconCta;
