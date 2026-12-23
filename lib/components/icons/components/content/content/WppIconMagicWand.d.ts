import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconMagicWand extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconMagicWand extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconMagicWand` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconMagicWandElement extends WppElement<Components.WppIconMagicWand> {
    }
}
/**
 * WppIconMagicWand — Magic Wand icon (Figma Magic Wand).
 *
 * Figma: node 20290:714 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconMagicWand: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconMagicWandElement> & import("react").RefAttributes<HTMLWppIconMagicWandElement>>;
export default WppIconMagicWand;
