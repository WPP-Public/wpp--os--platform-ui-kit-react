import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCalendarDismiss extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCalendarDismiss extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCalendarDismiss` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCalendarDismissElement extends WppElement<Components.WppIconCalendarDismiss> {
    }
}
/**
 * WppIconCalendarDismiss — Calendar Dismiss icon (Figma Calendar Dismiss).
 *
 * Figma: node 15501:1228 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCalendarDismiss: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCalendarDismissElement> & import("react").RefAttributes<HTMLWppIconCalendarDismissElement>>;
export default WppIconCalendarDismiss;
