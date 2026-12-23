import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconIncomplete extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconIncomplete extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconIncomplete` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconIncompleteElement extends WppElement<Components.WppIconIncomplete> {
    }
}
/**
 * WppIconIncomplete — Incomplete / Progress / Empty / In Progress / Status icon.
 *
 * Figma: node 20976:417 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Status
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconIncomplete: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconIncompleteElement> & import("react").RefAttributes<HTMLWppIconIncompleteElement>>;
export default WppIconIncomplete;
