import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconStopFilled extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconStopFilled extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconStopFilled` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconStopFilledElement extends WppElement<Components.WppIconStopFilled> {
    }
}
/**
 * WppIconStopFilled — Stop (filled) icon.
 *
 * No Figma design: the artwork is kept as published, a person's decision (2026-11-20).
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconStopFilled: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconStopFilledElement> & import("react").RefAttributes<HTMLWppIconStopFilledElement>>;
export default WppIconStopFilled;
