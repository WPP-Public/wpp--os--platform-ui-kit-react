import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSuccess extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSuccess extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSuccess` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSuccessElement extends WppElement<Components.WppIconSuccess> {
    }
}
/**
 * WppIconSuccess — Success / Done / Completed / Approved icon.
 *
 * Figma: node 15501:162 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Status
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSuccess: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSuccessElement> & import("react").RefAttributes<HTMLWppIconSuccessElement>>;
export default WppIconSuccess;
