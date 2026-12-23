import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBookFaq extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBookFaq extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBookFaq` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBookFaqElement extends WppElement<Components.WppIconBookFaq> {
    }
}
/**
 * WppIconBookFaq — Book FAQ icon (Figma Book FAQ).
 *
 * Figma: node 15501:335 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBookFaq: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBookFaqElement> & import("react").RefAttributes<HTMLWppIconBookFaqElement>>;
export default WppIconBookFaq;
