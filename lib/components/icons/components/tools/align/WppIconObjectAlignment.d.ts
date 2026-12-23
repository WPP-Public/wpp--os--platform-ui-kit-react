import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconWithDirectionElementMembers, WppIconWithDirectionOwnProps, WppIconWithDirectionProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconObjectAlignment extends WppIconWithDirectionOwnProps<'WppIconObjectAlignment'> {
        }
    }
    namespace Components {
        interface WppIconObjectAlignment extends WppIconWithDirectionElementMembers<'WppIconObjectAlignment'> {
        }
    }
}
declare global {
    /** What a `WppIconObjectAlignment` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconObjectAlignmentElement extends WppElement<Components.WppIconObjectAlignment> {
    }
}
/**
 * WppIconObjectAlignment — Direction (direction) icon (Figma Direction (direction)), one variant per `direction`.
 *
 * Figma: node 15501:690 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconObjectAlignment: import("react").ForwardRefExoticComponent<WppIconWithDirectionProps<"WppIconObjectAlignment", HTMLWppIconObjectAlignmentElement> & import("react").RefAttributes<HTMLWppIconObjectAlignmentElement>>;
export default WppIconObjectAlignment;
