import type { WppSkeletonProps } from './types.js';
/**
 * WppSkeleton — a shimmer placeholder used while content is loading.
 *
 * Renders as a grey animated block; the consumer chooses its shape (`variant`) and can override
 * its size via `width` and `height`. The element is always hidden from assistive technology
 * (`aria-hidden="true"`).
 *
 * API: `./types.ts`
 */
export declare const WppSkeleton: import("react").ForwardRefExoticComponent<WppSkeletonProps & import("react").RefAttributes<HTMLWppSkeletonElement>>;
