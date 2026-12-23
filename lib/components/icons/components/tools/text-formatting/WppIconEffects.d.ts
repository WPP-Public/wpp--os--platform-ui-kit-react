import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconEffects extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconEffects extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconEffects` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconEffectsElement extends WppElement<Components.WppIconEffects> {
    }
}
/**
 * WppIconEffects — Effects icon (Figma Effects).
 *
 * Figma: node 15501:517 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconEffects: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconEffectsElement> & import("react").RefAttributes<HTMLWppIconEffectsElement>>;
export default WppIconEffects;
