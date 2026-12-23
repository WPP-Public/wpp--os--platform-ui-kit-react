import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSport extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSport extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSport` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSportElement extends WppElement<Components.WppIconSport> {
    }
}
/**
 * WppIconSport — Sport icon (Figma Sport).
 *
 * Figma: node 18278:647 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSport: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSportElement> & import("react").RefAttributes<HTMLWppIconSportElement>>;
export default WppIconSport;
