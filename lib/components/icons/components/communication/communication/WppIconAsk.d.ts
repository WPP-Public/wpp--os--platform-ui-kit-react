import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconAsk extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconAsk extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconAsk` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconAskElement extends WppElement<Components.WppIconAsk> {
    }
}
/**
 * WppIconAsk — Ask / Question icon.
 *
 * No Figma design: the artwork is kept as published, a person's decision (2026-11-20).
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconAsk: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconAskElement> & import("react").RefAttributes<HTMLWppIconAskElement>>;
export default WppIconAsk;
