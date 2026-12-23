import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCalendar3Days extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCalendar3Days extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCalendar3Days` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCalendar3DaysElement extends WppElement<Components.WppIconCalendar3Days> {
    }
}
/**
 * WppIconCalendar3Days — Calendar 3 Days icon (Figma Calendar 3 Days).
 *
 * Figma: node 15501:1216 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCalendar3Days: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCalendar3DaysElement> & import("react").RefAttributes<HTMLWppIconCalendar3DaysElement>>;
export default WppIconCalendar3Days;
