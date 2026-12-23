import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconNextFilled extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconNextFilled extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconNextFilled` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconNextFilledElement extends WppElement<Components.WppIconNextFilled> {
    }
}
/**
 * WppIconNextFilled — Next (filled) icon.
 *
 * No Figma design: the artwork is kept as published, a person's decision (2026-11-20).
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconNextFilled: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconNextFilledElement> & import("react").RefAttributes<HTMLWppIconNextFilledElement>>;
export default WppIconNextFilled;
