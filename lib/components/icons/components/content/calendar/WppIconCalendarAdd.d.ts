import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCalendarAdd extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCalendarAdd extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCalendarAdd` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCalendarAddElement extends WppElement<Components.WppIconCalendarAdd> {
    }
}
/**
 * WppIconCalendarAdd — Calendar Add icon (Figma Calendar Add).
 *
 * Figma: node 15501:1224 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCalendarAdd: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCalendarAddElement> & import("react").RefAttributes<HTMLWppIconCalendarAddElement>>;
export default WppIconCalendarAdd;
