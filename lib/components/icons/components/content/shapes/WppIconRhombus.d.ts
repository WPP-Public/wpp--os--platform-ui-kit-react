import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconRhombus extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconRhombus extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconRhombus` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconRhombusElement extends WppElement<Components.WppIconRhombus> {
    }
}
/**
 * WppIconRhombus — Rhombus icon (Figma Rhombus).
 *
 * Figma: node 15501:1271 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconRhombus: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconRhombusElement> & import("react").RefAttributes<HTMLWppIconRhombusElement>>;
export default WppIconRhombus;
