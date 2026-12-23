import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconFloatLeft extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconFloatLeft extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconFloatLeft` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconFloatLeftElement extends WppElement<Components.WppIconFloatLeft> {
    }
}
/**
 * WppIconFloatLeft — Float left (image left of wrapped text) icon.
 *
 * No Figma design: the artwork is kept as published, a person's decision (2026-11-20).
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconFloatLeft: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconFloatLeftElement> & import("react").RefAttributes<HTMLWppIconFloatLeftElement>>;
export default WppIconFloatLeft;
