/**
 * The public types of `wpp-skeleton` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
/** The props of `wpp-skeleton`, all optional — published as `JSX.WppSkeleton`. */
interface WppSkeletonOwnProps {
    /**
     * Height of the skeleton. If omitted, the default for the variant applies — 80 px for both
     * variants. A plain number is treated as pixels.
     */
    height?: string | number;
    /**
     * Shape of the skeleton placeholder. `'rectangle'` (default) renders a rounded rectangle as
     * wide as its container and 80 px high; `'circle'` renders a circle at 80 × 80 px, round at any
     * size (a pill when wider than high). Override
     * either dimension with `width` or `height`.
     */
    variant?: 'rectangle' | 'circle';
    /**
     * Width of the skeleton. If omitted, the default for the variant applies — the container's
     * full width for `'rectangle'`, 80 px for `'circle'`. A plain number is treated as pixels.
     */
    width?: string | number;
}
/**
 * The component's props: its own props (`JSX.WppSkeleton`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppSkeletonProps extends WppSkeletonOwnProps, Omit<WppBaseProps<HTMLWppSkeletonElement>, keyof WppSkeletonOwnProps> {
}
/** The own props as the element exposes them (`Components.WppSkeleton`). */
interface WppSkeletonElementProps {
    /**
     * Height of skeleton, if width is not passed, then it use default value - 80px
     */
    height: string | number;
    /**
     * Indicates the skeleton variant
     */
    variant: 'rectangle' | 'circle';
    /**
     * Width of skeleton, if width is not passed, then it use default values. For rectangle it's 240px, for circle - 80px
     */
    width: string | number;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppSkeleton`, this library's `JSX.WppSkeleton` (`docs/api/README.md` §1). */
        interface WppSkeleton extends WppSkeletonOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppSkeleton`); `HTMLWppSkeletonElement` extends it. */
        interface WppSkeleton extends Readonly<WppSkeletonElementProps> {
        }
    }
}
declare global {
    /** What a `WppSkeleton` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppSkeletonElement extends WppElement<Components.WppSkeleton> {
    }
}
export {};
