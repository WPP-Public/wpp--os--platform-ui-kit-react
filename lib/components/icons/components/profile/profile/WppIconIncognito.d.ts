import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconIncognito extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconIncognito extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconIncognito` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconIncognitoElement extends WppElement<Components.WppIconIncognito> {
    }
}
/**
 * WppIconIncognito — Incognito icon (Figma Incognito).
 *
 * Figma: node 15501:215 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Profile
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconIncognito: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconIncognitoElement> & import("react").RefAttributes<HTMLWppIconIncognitoElement>>;
export default WppIconIncognito;
