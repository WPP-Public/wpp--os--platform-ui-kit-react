import type { EmptyStateName, ThemeColorToken } from './types.js';
export type EmptyStateStatus = 'loading' | 'ready' | 'failed';
export interface EmptyStateGraphic {
    status: EmptyStateStatus;
    /** The token colouring the image's blurred shadow, once its animation has loaded (four of them have one). */
    shadowColorToken: ThemeColorToken | null;
    /** The element lottie draws into. */
    containerRef: {
        current: HTMLDivElement | null;
    };
    /** The shadow-tint filter's id: unique on the page, as every image's filter shares the page's id space. */
    filterId: string;
}
/**
 * Drives one image's animation: loads lottie-web and the image's data, resolves its colours, plays it
 * in once and holds its resting frame, and tears it down on unmount. The image's root (the ref's
 * element) is the parent of the box lottie draws into.
 */
export declare function useEmptyStateGraphic(name: EmptyStateName): EmptyStateGraphic;
interface EmptyStateGraphicViewProps {
    graphic: EmptyStateGraphic;
    width?: number;
    height?: number;
}
/**
 * The markup inside every image's root: the box lottie draws into, always at its
 * final size; a skeleton over it while loading, so the swap cannot move the layout; and, for an image
 * with a shadow, the filter that colours it.
 */
export declare function EmptyStateGraphicView({ graphic, width, height }: EmptyStateGraphicViewProps): import("react").JSX.Element;
/** The class every image's root carries for its layout. */
export declare const emptyStateRootClass: string;
export {};
