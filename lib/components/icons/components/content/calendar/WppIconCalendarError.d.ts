import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCalendarError extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCalendarError extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCalendarError` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCalendarErrorElement extends WppElement<Components.WppIconCalendarError> {
    }
}
/**
 * WppIconCalendarError — Calendar Error icon (Figma Calendar Error).
 *
 * Figma: node 15501:1236 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCalendarError: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCalendarErrorElement> & import("react").RefAttributes<HTMLWppIconCalendarErrorElement>>;
export default WppIconCalendarError;
