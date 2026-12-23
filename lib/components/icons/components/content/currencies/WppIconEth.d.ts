import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconEth extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconEth extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconEth` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconEthElement extends WppElement<Components.WppIconEth> {
    }
}
/**
 * WppIconEth — Ethereum icon (Figma Ethereum).
 *
 * Figma: node 16344:1967 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconEth: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconEthElement> & import("react").RefAttributes<HTMLWppIconEthElement>>;
export default WppIconEth;
