import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconWithDirectionElementMembers, WppIconWithDirectionOwnProps, WppIconWithDirectionProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconMaximise extends WppIconWithDirectionOwnProps<'WppIconMaximise'> {
        }
    }
    namespace Components {
        interface WppIconMaximise extends WppIconWithDirectionElementMembers<'WppIconMaximise'> {
        }
    }
}
declare global {
    /** What a `WppIconMaximise` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconMaximiseElement extends WppElement<Components.WppIconMaximise> {
    }
}
/**
 * WppIconMaximise — Maximise Vertical (direction) icon (Figma Maximise Vertical (direction)), one variant per `direction`.
 *
 * Figma: node 15501:594 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconMaximise: import("react").ForwardRefExoticComponent<WppIconWithDirectionProps<"WppIconMaximise", HTMLWppIconMaximiseElement> & import("react").RefAttributes<HTMLWppIconMaximiseElement>>;
export default WppIconMaximise;
