import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCalendarMonth extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCalendarMonth extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCalendarMonth` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCalendarMonthElement extends WppElement<Components.WppIconCalendarMonth> {
    }
}
/**
 * WppIconCalendarMonth — Calendar Month icon (Figma Calendar Month).
 *
 * Figma: node 15501:1220 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCalendarMonth: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCalendarMonthElement> & import("react").RefAttributes<HTMLWppIconCalendarMonthElement>>;
export default WppIconCalendarMonth;
