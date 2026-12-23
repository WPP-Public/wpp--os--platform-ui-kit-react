import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconRecordStop extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconRecordStop extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconRecordStop` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconRecordStopElement extends WppElement<Components.WppIconRecordStop> {
    }
}
/**
 * WppIconRecordStop — Stop (Record Stop) icon (Figma Stop (Record Stop)).
 *
 * Figma: node 15501:1861 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconRecordStop: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconRecordStopElement> & import("react").RefAttributes<HTMLWppIconRecordStopElement>>;
export default WppIconRecordStop;
