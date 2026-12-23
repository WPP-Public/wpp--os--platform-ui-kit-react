import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconRedo extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconRedo extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconRedo` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconRedoElement extends WppElement<Components.WppIconRedo> {
    }
}
/**
 * WppIconRedo — Redo icon.
 *
 * Figma: node 17848:177 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions / Content Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconRedo: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconRedoElement> & import("react").RefAttributes<HTMLWppIconRedoElement>>;
export default WppIconRedo;
