import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconWithDirectionElementMembers, WppIconWithDirectionOwnProps, WppIconWithDirectionProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconSplit extends WppIconWithDirectionOwnProps<'WppIconSplit'> {
        }
    }
    namespace Components {
        interface WppIconSplit extends WppIconWithDirectionElementMembers<'WppIconSplit'> {
        }
    }
}
declare global {
    /** What a `WppIconSplit` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconSplitElement extends WppElement<Components.WppIconSplit> {
    }
}
/**
 * WppIconSplit — Split icon (Figma Split).
 *
 * It takes a `direction` (`horizontal`, `vertical`) but draws the same artwork for each, as Figma has one Split.
 *
 * Figma: node 15501:577 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconSplit: import("react").ForwardRefExoticComponent<WppIconWithDirectionProps<"WppIconSplit", HTMLWppIconSplitElement> & import("react").RefAttributes<HTMLWppIconSplitElement>>;
export default WppIconSplit;
