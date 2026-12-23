import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconWithDirectionElementMembers, WppIconWithDirectionOwnProps, WppIconWithDirectionProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconMinimise extends WppIconWithDirectionOwnProps<'WppIconMinimise'> {
        }
    }
    namespace Components {
        interface WppIconMinimise extends WppIconWithDirectionElementMembers<'WppIconMinimise'> {
        }
    }
}
declare global {
    /** What a `WppIconMinimise` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconMinimiseElement extends WppElement<Components.WppIconMinimise> {
    }
}
/**
 * WppIconMinimise — Minimise Vertical (direction) icon (Figma Minimise Vertical (direction)), one variant per `direction`.
 *
 * Figma: node 15501:598 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconMinimise: import("react").ForwardRefExoticComponent<WppIconWithDirectionProps<"WppIconMinimise", HTMLWppIconMinimiseElement> & import("react").RefAttributes<HTMLWppIconMinimiseElement>>;
export default WppIconMinimise;
