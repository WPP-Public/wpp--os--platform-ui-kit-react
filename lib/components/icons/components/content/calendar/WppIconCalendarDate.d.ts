import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCalendarDate extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCalendarDate extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCalendarDate` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCalendarDateElement extends WppElement<Components.WppIconCalendarDate> {
    }
}
/**
 * WppIconCalendarDate — Calendar Date icon (Figma Calendar Date).
 *
 * Figma: node 15501:1232 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCalendarDate: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCalendarDateElement> & import("react").RefAttributes<HTMLWppIconCalendarDateElement>>;
export default WppIconCalendarDate;
