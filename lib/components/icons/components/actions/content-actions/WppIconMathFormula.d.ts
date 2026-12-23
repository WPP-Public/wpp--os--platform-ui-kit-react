import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconElementMembers, WppIconOwnProps, WppIconProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconMathFormula extends WppIconOwnProps {
        }
    }
    namespace Components {
        interface WppIconMathFormula extends WppIconElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconMathFormula` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconMathFormulaElement extends WppElement<Components.WppIconMathFormula> {
    }
}
/**
 * WppIconMathFormula — Math Formula icon (Figma Math Formula).
 *
 * Figma: node 21232:242 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA)
 * Category: Actions
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconMathFormula: import("react").ForwardRefExoticComponent<WppIconProps<HTMLWppIconMathFormulaElement> & import("react").RefAttributes<HTMLWppIconMathFormulaElement>>;
export default WppIconMathFormula;
