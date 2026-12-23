import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconStatisticDocument extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconStatisticDocument extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconStatisticDocument` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconStatisticDocumentElement extends WppElement<Components.WppIconStatisticDocument> {
    }
}
/**
 * WppIconStatisticDocument — Statistic Document icon (Figma Statistic Document).
 *
 * Figma: node 15501:1082 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconStatisticDocument: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconStatisticDocumentElement> & import("react").RefAttributes<HTMLWppIconStatisticDocumentElement>>;
export default WppIconStatisticDocument;
