import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconWithDirectionElementMembers, WppIconWithDirectionOwnProps, WppIconWithDirectionProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconMerge extends WppIconWithDirectionOwnProps<'WppIconMerge'> {
        }
    }
    namespace Components {
        interface WppIconMerge extends WppIconWithDirectionElementMembers<'WppIconMerge'> {
        }
    }
}
declare global {
    /** What a `WppIconMerge` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconMergeElement extends WppElement<Components.WppIconMerge> {
    }
}
/**
 * WppIconMerge — Merge icon (Figma Merge).
 *
 * It takes a `direction` (`horizontal`, `vertical`) but draws the same artwork for each, as Figma has one Merge.
 *
 * Figma: node 15501:573 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Tools
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconMerge: import("react").ForwardRefExoticComponent<WppIconWithDirectionProps<"WppIconMerge", HTMLWppIconMergeElement> & import("react").RefAttributes<HTMLWppIconMergeElement>>;
export default WppIconMerge;
