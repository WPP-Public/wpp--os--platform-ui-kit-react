import type { WppAudioPlayerProps } from './types.js';
/**
 * WppAudioPlayer - plays one audio track with a seek bar, the elapsed and total time, skip back and
 * forward, play/pause, a playback speed menu and a volume slider behind a mute button.
 *
 * Built as Figma 5.0's AudioPlayer (114677:41509) and its parts: the seek bar (`.AudioPlayer-AudioLength`,
 * 114449:12874), the volume control (`.AudioPlayer-Volume`, 114449:12842) and the playback speed control
 * (`.AudioPlayer-PlaybackSpeed`, 114658:40599). Its buttons are this library's
 * `WppActionButton`s in `WppTooltip`s; the speed menu a `WppPopover` holding a `WppPillGroup`.
 *
 * The audio itself is a hidden native `<audio>`: its media events drive the player's state and its
 * `wpp*` events. One keyboard map serves the whole player (`handleKeyDown`): a key does
 * the same thing wherever the focus is inside it - the player itself, a button or either slider.
 *
 * API: `./types.ts`
 */
export declare const WppAudioPlayer: import("react").ForwardRefExoticComponent<WppAudioPlayerProps & import("react").RefAttributes<HTMLWppAudioPlayerElement>>;
