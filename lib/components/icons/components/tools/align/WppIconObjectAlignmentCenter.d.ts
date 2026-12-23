import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconWithDirectionElementMembers, WppIconWithDirectionOwnProps, WppIconWithDirectionProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconObjectAlignmentCenter extends WppIconWithDirectionOwnProps<'WppIconObjectAlignmentCenter'> {
        }
    }
    namespace Components {
        interface WppIconObjectAlignmentCenter extends WppIconWithDirectionElementMembers<'WppIconObjectAlignmentCenter'> {
        }
    }
}
declare global {
    /** What a `WppIconObjectAlignmentCenter` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconObjectAlignmentCenterElement extends WppElement<Components.WppIconObjectAlignmentCenter> {
    }
}
/**
 * WppIconObjectAlignmentCenter — Direction (direction) icon (Figma Direction (direction)), one variant per `direction`.
 *
 * Figma: node 15501:700 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconObjectAlignmentCenter: import("react").ForwardRefExoticComponent<WppIconWithDirectionProps<"WppIconObjectAlignmentCenter", HTMLWppIconObjectAlignmentCenterElement> & import("react").RefAttributes<HTMLWppIconObjectAlignmentCenterElement>>;
export default WppIconObjectAlignmentCenter;
