import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCompose extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCompose extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCompose` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconComposeElement extends WppElement<Components.WppIconCompose> {
    }
}
/**
 * WppIconCompose — Compose icon (Figma Compose).
 *
 * Figma: node 15501:1660 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCompose: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconComposeElement> & import("react").RefAttributes<HTMLWppIconComposeElement>>;
export default WppIconCompose;
