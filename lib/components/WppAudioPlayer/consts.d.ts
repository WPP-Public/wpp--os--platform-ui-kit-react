import type { AudioPlayerLocales } from './types.js';
/** Tracks this long or longer show their times as `HH:MM:SS` (`'extended'`); shorter ones as `MM:SS`. */
export declare const SECONDS_IN_HOUR = 3600;
export declare const SECONDS_IN_MINUTE = 60;
/**
 * The default for `playbackRates`: the speeds the playback speed menu offers. The released default,
 * kept: an app that passes no `playbackRates` relies on these.
 */
export declare const DEFAULT_PLAYBACK_RATES: number[];
/** How far the skip buttons and the Left/Right arrow keys move the playback position, in seconds. */
export declare const AUDIO_SKIP_TIME_VALUE = 10;
/** How far the Up/Down arrow keys move the volume, on the 0-1 scale. */
export declare const VOLUME_SKIP_VALUE = 0.05;
/** ARIA roles whose element Space activates, so the play/pause shortcut leaves Space to them. */
export declare const SPACE_ACTIVATED_ROLES: string[];
/**
 * How long the volume slider stays open after the pointer or the focus leaves it, in ms. No Figma node
 * gives a timing: the released value, kept.
 */
export declare const VOLUME_SLIDER_HIDE_DELAY = 300;
/** How long a keyboard volume change shows the slider for, in ms. No Figma node: the released value, kept. */
export declare const VOLUME_SLIDER_REVEAL_DELAY = 1000;
/** The English texts, each replaced by the same key of `locales`. */
export declare const AUDIO_PLAYER_LOCALES_DEFAULTS: Required<AudioPlayerLocales>;
/**
 * The keys the player handles wherever the focus is inside it, as `aria-keyshortcuts` names them, so
 * assistive technology can tell the user they exist.
 */
export declare const AUDIO_PLAYER_KEY_SHORTCUTS = "Space ArrowLeft ArrowRight Home End ArrowUp ArrowDown M";
