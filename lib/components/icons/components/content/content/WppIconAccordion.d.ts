import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconAccordion extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconAccordion extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconAccordion` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconAccordionElement extends WppElement<Components.WppIconAccordion> {
    }
}
/**
 * WppIconAccordion — Accordeon icon (Figma Accordeon).
 *
 * Figma: node 21089:912 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Content
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconAccordion: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconAccordionElement> & import("react").RefAttributes<HTMLWppIconAccordionElement>>;
export default WppIconAccordion;
