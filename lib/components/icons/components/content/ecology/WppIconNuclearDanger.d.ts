import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconNuclearDanger extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconNuclearDanger extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconNuclearDanger` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconNuclearDangerElement extends WppElement<Components.WppIconNuclearDanger> {
    }
}
/**
 * WppIconNuclearDanger — Nuclear Danger icon (Figma Nuclear Danger).
 *
 * Figma: node 20312:418 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconNuclearDanger: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconNuclearDangerElement> & import("react").RefAttributes<HTMLWppIconNuclearDangerElement>>;
export default WppIconNuclearDanger;
