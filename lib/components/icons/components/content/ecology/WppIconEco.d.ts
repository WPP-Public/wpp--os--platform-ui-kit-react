import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconEco extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconEco extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconEco` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconEcoElement extends WppElement<Components.WppIconEco> {
    }
}
/**
 * WppIconEco — Eco icon (Figma Eco).
 *
 * Figma: node 20312:384 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconEco: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconEcoElement> & import("react").RefAttributes<HTMLWppIconEcoElement>>;
export default WppIconEco;
