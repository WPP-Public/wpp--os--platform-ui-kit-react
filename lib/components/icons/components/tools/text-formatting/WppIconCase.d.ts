import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCase extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCase extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCase` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCaseElement extends WppElement<Components.WppIconCase> {
    }
}
/**
 * WppIconCase — Case icon (Figma Case).
 *
 * Figma: node 15501:554 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCase: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCaseElement> & import("react").RefAttributes<HTMLWppIconCaseElement>>;
export default WppIconCase;
