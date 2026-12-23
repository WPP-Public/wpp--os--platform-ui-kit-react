import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconVideoOn extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconVideoOn extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconVideoOn` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconVideoOnElement extends WppElement<Components.WppIconVideoOn> {
    }
}
/**
 * WppIconVideoOn — Video, State=On icon (Figma Video, State=On).
 *
 * Figma: node 15501:462 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Media
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconVideoOn: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconVideoOnElement> & import("react").RefAttributes<HTMLWppIconVideoOnElement>>;
export default WppIconVideoOn;
