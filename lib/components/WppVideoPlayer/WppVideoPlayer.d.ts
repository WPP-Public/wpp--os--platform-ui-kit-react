import type { WppVideoPlayerProps } from './types.js';
/**
 * WppVideoPlayer - plays a video in a player of its own: a big play button over the thumbnail until it
 * starts, then a bar along the bottom with play/pause, the elapsed time, a seek bar, the total time and,
 * as configured, captions, volume and fullscreen. While the video plays the bar fades out after a few
 * seconds of no pointer movement and comes back on the next move, key or focus.
 *
 * Figma's Video Player is out of date (docs/figma-components.json, a person's decision), so its look
 * and layout are held to the release, not to Figma: what 5.0 gives (its tokens, the bar's parts) is
 * followed, and what it has no node for (the captions, the keyboard rings, the fullscreen bar's
 * width) keeps the released value. Its buttons are this library's `WppActionButton`s, inverted; its
 * times `WppTypography`.
 *
 * The video is a native `<video>` without its own controls. Its media events keep the
 * player's state; one keyboard map (`handleKeyDown`) serves the whole player once it has started.
 *
 * API: `./types.ts`
 */
export declare const WppVideoPlayer: import("react").ForwardRefExoticComponent<WppVideoPlayerProps & import("react").RefAttributes<HTMLWppVideoPlayerElement>>;
