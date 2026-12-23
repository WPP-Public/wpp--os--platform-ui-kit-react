import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconPound extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconPound extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconPound` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconPoundElement extends WppElement<Components.WppIconPound> {
    }
}
/**
 * WppIconPound — Pound icon (Figma Pound).
 *
 * Figma: node 16344:1962 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconPound: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconPoundElement> & import("react").RefAttributes<HTMLWppIconPoundElement>>;
export default WppIconPound;
