import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDataViewCards extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconDataViewCards extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconDataViewCards` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDataViewCardsElement extends WppElement<Components.WppIconDataViewCards> {
    }
}
/**
 * WppIconDataViewCards — View=Card icon (Figma View=Card).
 *
 * Figma: node 15501:1881 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDataViewCards: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconDataViewCardsElement> & import("react").RefAttributes<HTMLWppIconDataViewCardsElement>>;
export default WppIconDataViewCards;
