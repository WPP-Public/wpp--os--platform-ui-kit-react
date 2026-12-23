import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSchool extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconSchool extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconSchool` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSchoolElement extends WppElement<Components.WppIconSchool> {
    }
}
/**
 * WppIconSchool — School icon (Figma School).
 *
 * Figma: node 18278:728 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSchool: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconSchoolElement> & import("react").RefAttributes<HTMLWppIconSchoolElement>>;
export default WppIconSchool;
