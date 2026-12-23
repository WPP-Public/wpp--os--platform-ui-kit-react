import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconEyeOn extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconEyeOn extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconEyeOn` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconEyeOnElement extends WppElement<Components.WppIconEyeOn> {
    }
}
/**
 * WppIconEyeOn — State=On (Eye) icon (Figma State=On (Eye)).
 *
 * Figma: node 15501:1929 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconEyeOn: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconEyeOnElement> & import("react").RefAttributes<HTMLWppIconEyeOnElement>>;
export default WppIconEyeOn;
