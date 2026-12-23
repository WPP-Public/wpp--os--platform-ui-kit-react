import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconEraser extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconEraser extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconEraser` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconEraserElement extends WppElement<Components.WppIconEraser> {
    }
}
/**
 * WppIconEraser — Eraser icon (Figma Eraser).
 *
 * Figma: node 15501:1738 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconEraser: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconEraserElement> & import("react").RefAttributes<HTMLWppIconEraserElement>>;
export default WppIconEraser;
