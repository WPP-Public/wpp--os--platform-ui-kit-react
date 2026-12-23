import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconStop extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconStop extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconStop` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconStopElement extends WppElement<Components.WppIconStop> {
    }
}
/**
 * WppIconStop — Stop icon (Figma Stop).
 *
 * Figma: node 15501:1845 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconStop: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconStopElement> & import("react").RefAttributes<HTMLWppIconStopElement>>;
export default WppIconStop;
