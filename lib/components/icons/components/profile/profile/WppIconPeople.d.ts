import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconPeople extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconPeople extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconPeople` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconPeopleElement extends WppElement<Components.WppIconPeople> {
    }
}
/**
 * WppIconPeople — People icon (Figma People).
 *
 * Figma: node 15501:195 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Profile
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconPeople: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconPeopleElement> & import("react").RefAttributes<HTMLWppIconPeopleElement>>;
export default WppIconPeople;
