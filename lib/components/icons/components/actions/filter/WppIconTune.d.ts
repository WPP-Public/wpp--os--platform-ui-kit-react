import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTune extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconTune extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTune` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTuneElement extends WppElement<Components.WppIconTune> {
    }
}
/**
 * WppIconTune — Tune / Filter / Options / Slider icon.
 *
 * Figma: node 15501:1818 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions / Filter
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTune: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconTuneElement> & import("react").RefAttributes<HTMLWppIconTuneElement>>;
export default WppIconTune;
