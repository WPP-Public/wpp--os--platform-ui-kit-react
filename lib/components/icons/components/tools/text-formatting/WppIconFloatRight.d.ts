import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconFloatRight extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconFloatRight extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconFloatRight` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconFloatRightElement extends WppElement<Components.WppIconFloatRight> {
    }
}
/**
 * WppIconFloatRight — Float right (image right of wrapped text) icon.
 *
 * No Figma design: the artwork is kept as published, a person's decision (2026-11-20).
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconFloatRight: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconFloatRightElement> & import("react").RefAttributes<HTMLWppIconFloatRightElement>>;
export default WppIconFloatRight;
