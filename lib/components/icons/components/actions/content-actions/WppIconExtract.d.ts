import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconExtract extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconExtract extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconExtract` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconExtractElement extends WppElement<Components.WppIconExtract> {
    }
}
/**
 * WppIconExtract — Extract icon (`wpp-icon-extract`, Actions / Content actions).
 *
 * Its path is the released artwork, kept as a person asked when the icon was added; its Figma node
 * not read yet.
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconExtract: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconExtractElement> & import("react").RefAttributes<HTMLWppIconExtractElement>>;
export default WppIconExtract;
