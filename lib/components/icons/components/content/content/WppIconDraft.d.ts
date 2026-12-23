import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDraft extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconDraft extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconDraft` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDraftElement extends WppElement<Components.WppIconDraft> {
    }
}
/**
 * WppIconDraft — Draft icon (Figma Draft).
 *
 * Figma: node 15501:883 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDraft: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconDraftElement> & import("react").RefAttributes<HTMLWppIconDraftElement>>;
export default WppIconDraft;
