import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconFlagOn extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconFlagOn extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconFlagOn` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconFlagOnElement extends WppElement<Components.WppIconFlagOn> {
    }
}
/**
 * WppIconFlagOn — State=On (Flag) icon (Figma State=On (Flag)).
 *
 * Figma: node 15501:1985 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconFlagOn: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconFlagOnElement> & import("react").RefAttributes<HTMLWppIconFlagOnElement>>;
export default WppIconFlagOn;
