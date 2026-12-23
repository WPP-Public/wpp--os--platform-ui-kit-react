import type { WppElement } from '../../../../../types/element.js';
import type { Components } from '../../../../../types/namespaces.js';
import type { WppIconTableSortWrapperElementMembers, WppIconTableSortWrapperOwnProps, WppIconTableSortWrapperProps } from '../../../types.js';
declare module '../../../../../types/namespaces.js' {
    namespace JSX {
        interface WppIconTableSortWrapper extends WppIconTableSortWrapperOwnProps {
        }
    }
    namespace Components {
        interface WppIconTableSortWrapper extends WppIconTableSortWrapperElementMembers {
        }
    }
}
declare global {
    /** What a `WppIconTableSortWrapper` ref points to: the icon's root element (`docs/api/icons.md`, *The element a ref points to*). */
    interface HTMLWppIconTableSortWrapperElement extends WppElement<Components.WppIconTableSortWrapper> {
    }
}
/**
 * WppIconTableSortWrapper — the table-sort arrows for a column's sort `direction`, in the hovered and
 * pressed states too. It renders the state icon (`WppIconTableSort`, `-Asc`, `-DescHover` …)
 * inside its root, with the arrow colours of that direction and state (`colors` over the defaults);
 * when `interactive`, pointing at it and pressing it move it between states, unless `isHovered` /
 * `isPressed` set the state (`docs/api/icons.md`, *Icons outside the shared contract*). It has no `color`
 * of its own: the arrows take theirs.
 *
 * Figma: the Table sort set, node 15567:31 in [DS] Icons & Images (file 1kCWq79o2wim5WB6xIpoYA), one variant per state
 * Category: Arrows
 * Built per docs/api/icons.md; its API is the shared icon API (`src/components/icons/types.ts`)
 */
export declare const WppIconTableSortWrapper: import("react").ForwardRefExoticComponent<WppIconTableSortWrapperProps<HTMLWppIconTableSortWrapperElement> & import("react").RefAttributes<HTMLWppIconTableSortWrapperElement>>;
export default WppIconTableSortWrapper;
