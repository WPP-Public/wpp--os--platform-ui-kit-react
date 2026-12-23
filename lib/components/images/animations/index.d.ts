/**
 * `emptyStateAnimations`: each image's animation, loaded on first use (`docs/api/images.md`).
 */
import type { EmptyStateAnimation, EmptyStateName } from '../types.js';
/** One `import()` per image, so each is its own chunk and a page fetches only the images it shows. */
export declare const emptyStateAnimations: Record<EmptyStateName, () => Promise<{
    default: EmptyStateAnimation;
}>>;
