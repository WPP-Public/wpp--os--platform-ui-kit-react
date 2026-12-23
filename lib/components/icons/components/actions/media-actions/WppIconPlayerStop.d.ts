import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconPlayerStop extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconPlayerStop extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconPlayerStop` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconPlayerStopElement extends WppElement<Components.WppIconPlayerStop> {
    }
}
/**
 * WppIconPlayerStop — Player stop (outlined square) icon.
 *
 * No Figma design: the artwork is kept as published, a person's decision (2026-11-20).
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconPlayerStop: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconPlayerStopElement> & import("react").RefAttributes<HTMLWppIconPlayerStopElement>>;
export default WppIconPlayerStop;
