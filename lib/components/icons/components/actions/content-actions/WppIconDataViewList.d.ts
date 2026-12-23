import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconDataViewList extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconDataViewList extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconDataViewList` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconDataViewListElement extends WppElement<Components.WppIconDataViewList> {
    }
}
/**
 * WppIconDataViewList — View=List icon (Figma View=List).
 *
 * Figma: node 15501:1883 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconDataViewList: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconDataViewListElement> & import("react").RefAttributes<HTMLWppIconDataViewListElement>>;
export default WppIconDataViewList;
