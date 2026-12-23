import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconFactory extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconFactory extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconFactory` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconFactoryElement extends WppElement<Components.WppIconFactory> {
    }
}
/**
 * WppIconFactory — Factory icon (Figma Factory).
 *
 * Figma: node 20312:398 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconFactory: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconFactoryElement> & import("react").RefAttributes<HTMLWppIconFactoryElement>>;
export default WppIconFactory;
