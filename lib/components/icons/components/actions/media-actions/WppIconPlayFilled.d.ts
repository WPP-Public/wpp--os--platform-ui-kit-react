import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconPlayFilled extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconPlayFilled extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconPlayFilled` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconPlayFilledElement extends WppElement<Components.WppIconPlayFilled> {
    }
}
/**
 * WppIconPlayFilled — Play (filled) icon.
 *
 * No Figma design: the artwork is kept as published, a person's decision (2026-11-20).
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconPlayFilled: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconPlayFilledElement> & import("react").RefAttributes<HTMLWppIconPlayFilledElement>>;
export default WppIconPlayFilled;
