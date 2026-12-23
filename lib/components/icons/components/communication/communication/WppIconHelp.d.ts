import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconWithDirectionElementMembers, WppIconWithDirectionOwnProps, WppIconWithDirectionProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconHelp extends WppIconWithDirectionOwnProps<'WppIconHelp'> {
        }
    }
    namespace Components {
        interface WppIconHelp extends WppIconWithDirectionElementMembers<'WppIconHelp'> {
        }
    }
}
declare global {
    /** What a `WppIconHelp` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconHelpElement extends WppElement<Components.WppIconHelp> {
    }
}
/**
 * WppIconHelp — Help / Question icon.
 *
 * It takes a `direction` (`right`, `down`) but draws the same artwork for each.
 *
 * No Figma design: the artwork is kept as published, a person's decision (2026-11-20).
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconHelp: import("react").ForwardRefExoticComponent<WppIconWithDirectionProps<"WppIconHelp", HTMLWppIconHelpElement> & import("react").RefAttributes<HTMLWppIconHelpElement>>;
export default WppIconHelp;
