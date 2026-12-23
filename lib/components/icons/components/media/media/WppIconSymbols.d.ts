import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSymbols extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSymbols extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSymbols` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSymbolsElement extends WppElement<Components.WppIconSymbols> {
    }
}
/**
 * WppIconSymbols — Symbols icon (Figma Symbols).
 *
 * Figma: node 15501:298 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSymbols: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSymbolsElement> & import("react").RefAttributes<HTMLWppIconSymbolsElement>>;
export default WppIconSymbols;
