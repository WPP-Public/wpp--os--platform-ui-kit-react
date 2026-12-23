import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconRanking extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconRanking extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconRanking` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconRankingElement extends WppElement<Components.WppIconRanking> {
    }
}
/**
 * WppIconRanking — Ranking icon (Figma Ranking).
 *
 * Figma: node 15501:1094 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconRanking: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconRankingElement> & import("react").RefAttributes<HTMLWppIconRankingElement>>;
export default WppIconRanking;
