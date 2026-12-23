import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconBlockquote extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconBlockquote extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconBlockquote` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconBlockquoteElement extends WppElement<Components.WppIconBlockquote> {
    }
}
/**
 * WppIconBlockquote — Quote icon (Figma Quote).
 *
 * Figma: node 15501:546 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconBlockquote: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconBlockquoteElement> & import("react").RefAttributes<HTMLWppIconBlockquoteElement>>;
export default WppIconBlockquote;
