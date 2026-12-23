import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDarkTheme extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconDarkTheme extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconDarkTheme` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDarkThemeElement extends WppElement<Components.WppIconDarkTheme> {
    }
}
/**
 * WppIconDarkTheme — Dark Mode icon (Figma Dark Mode).
 *
 * Figma: node 15501:924 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDarkTheme: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconDarkThemeElement> & import("react").RefAttributes<HTMLWppIconDarkThemeElement>>;
export default WppIconDarkTheme;
