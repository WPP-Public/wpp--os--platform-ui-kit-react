import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconFloatCenter extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconFloatCenter extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconFloatCenter` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconFloatCenterElement extends WppElement<Components.WppIconFloatCenter> {
    }
}
/**
 * WppIconFloatCenter — Float centre (image between lines of text) icon.
 *
 * No Figma design: the artwork is kept as published, a person's decision (2026-11-20).
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconFloatCenter: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconFloatCenterElement> & import("react").RefAttributes<HTMLWppIconFloatCenterElement>>;
export default WppIconFloatCenter;
