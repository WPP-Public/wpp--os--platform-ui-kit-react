import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconNightLife extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconNightLife extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconNightLife` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconNightLifeElement extends WppElement<Components.WppIconNightLife> {
    }
}
/**
 * WppIconNightLife — Night Life icon (Figma Night Life).
 *
 * Figma: node 18278:536 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Places
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconNightLife: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconNightLifeElement> & import("react").RefAttributes<HTMLWppIconNightLifeElement>>;
export default WppIconNightLife;
