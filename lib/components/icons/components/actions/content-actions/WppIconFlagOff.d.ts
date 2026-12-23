import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconFlagOff extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconFlagOff extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconFlagOff` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconFlagOffElement extends WppElement<Components.WppIconFlagOff> {
    }
}
/**
 * WppIconFlagOff — State=Off (Flag) icon (Figma State=Off (Flag)).
 *
 * Figma: node 15501:1987 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconFlagOff: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconFlagOffElement> & import("react").RefAttributes<HTMLWppIconFlagOffElement>>;
export default WppIconFlagOff;
