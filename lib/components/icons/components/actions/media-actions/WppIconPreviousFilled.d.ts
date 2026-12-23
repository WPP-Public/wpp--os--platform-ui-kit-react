import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconPreviousFilled extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconPreviousFilled extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconPreviousFilled` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconPreviousFilledElement extends WppElement<Components.WppIconPreviousFilled> {
    }
}
/**
 * WppIconPreviousFilled — Previous (filled) icon.
 *
 * No Figma design: the artwork is kept as published, a person's decision (2026-11-20).
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconPreviousFilled: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconPreviousFilledElement> & import("react").RefAttributes<HTMLWppIconPreviousFilledElement>>;
export default WppIconPreviousFilled;
