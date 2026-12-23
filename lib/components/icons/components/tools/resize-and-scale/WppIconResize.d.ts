import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconWithDirectionElementMembers, WppIconWithDirectionOwnProps, WppIconWithDirectionProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconResize extends WppIconWithDirectionOwnProps<'WppIconResize'> {
        }
    }
    namespace Components {
        interface WppIconResize extends WppIconWithDirectionElementMembers<'WppIconResize'> {
        }
    }
}
declare global {
    /** What a `WppIconResize` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconResizeElement extends WppElement<Components.WppIconResize> {
    }
}
/**
 * WppIconResize — Direction (direction) icon (Figma Direction (direction)), one variant per `direction`.
 *
 * Figma: node 15501:801 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconResize: import("react").ForwardRefExoticComponent<WppIconWithDirectionProps<"WppIconResize", HTMLWppIconResizeElement> & import("react").RefAttributes<HTMLWppIconResizeElement>>;
export default WppIconResize;
