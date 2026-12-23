import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconMention extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconMention extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconMention` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconMentionElement extends WppElement<Components.WppIconMention> {
    }
}
/**
 * WppIconMention — Mention icon (Figma Mention).
 *
 * Figma: node 15501:1452 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Communication
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconMention: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconMentionElement> & import("react").RefAttributes<HTMLWppIconMentionElement>>;
export default WppIconMention;
