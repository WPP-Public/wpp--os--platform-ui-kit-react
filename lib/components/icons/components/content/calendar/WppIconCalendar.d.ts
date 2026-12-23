import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCalendar extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCalendar extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCalendar` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCalendarElement extends WppElement<Components.WppIconCalendar> {
    }
}
/**
 * WppIconCalendar — Calendar / Date / Schedule icon.
 *
 * Figma: node 15501:1212 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content / Calendar
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCalendar: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCalendarElement> & import("react").RefAttributes<HTMLWppIconCalendarElement>>;
export default WppIconCalendar;
