import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconCampaign extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconCampaign extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconCampaign` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconCampaignElement extends WppElement<Components.WppIconCampaign> {
    }
}
/**
 * WppIconCampaign — Campaign icon (Figma Campaign).
 *
 * Figma: node 16344:1983 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconCampaign: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconCampaignElement> & import("react").RefAttributes<HTMLWppIconCampaignElement>>;
export default WppIconCampaign;
