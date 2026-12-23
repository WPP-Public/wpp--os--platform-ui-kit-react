/**
 * The public types of `wpp-audio-player` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
/**
 * Common MIME types for audio sources
 */
export type AudioSourceType = 'audio/mpeg' | 'audio/mp4' | 'audio/ogg' | 'audio/wav' | 'audio/webm' | 'audio/aac' | 'audio/flac' | 'audio/x-m4a' | string;
export type AudioPlayerStates = 'idle' | 'playing' | 'paused';
export type AudioTimeFormats = 'default' | 'extended';
export interface AudioPlayerTimeEventDetail {
    currentTime: number;
    duration: number;
}
export interface AudioPlayerVolumeEventDetail {
    volume: number;
    isMuted: boolean;
}
export interface AudioPlayerRateEventDetail {
    playbackRate: number;
}
export type AudioPlayerLocales = {
    notSupportedPlayer: string;
    hostAriaLabel: string;
    playButtonAriaLabel: string;
    pauseButtonAriaLabel: string;
    skipBackwardButtonAriaLabel: string;
    skipForwardButtonAriaLabel: string;
    progressAriaLabel: string;
    currentTimeAriaLabel: string;
    durationAriaLabel: string;
    volumeProgressLabel: string;
    muteButtonAriaLabel: string;
    unmuteButtonAriaLabel: string;
    playbackRateButtonAriaLabel: string;
    playingAnnouncement?: string;
    pausedAnnouncement?: string;
    mutedAnnouncement?: string;
    unmutedAnnouncement?: string;
};
/** The props of `wpp-audio-player`, all optional — published as `JSX.WppAudioPlayer`. */
interface WppAudioPlayerOwnProps {
    /**
     * The player's `role` (default `group`) and accessible name (default `locales.hostAriaLabel`, "Audio player"); its other keys become `aria-*` attributes on the player too. Name it after the track when a page has several players.
     */
    ariaProps?: AriaProps;
    /**
     * Starts playback as soon as the track's metadata has loaded. Browsers may block it until the user has interacted with the page, mostly not when it is muted: with `volume={0}` it starts muted, which browsers usually allow. A blocked start is logged, and the player stays paused.
     */
    autoplay?: boolean;
    /**
     * Replaces any of the player's texts: its name, every button's and slider's label (also their tooltips), the times' labels, what a keyboard shortcut did (`playingAnnouncement`, `pausedAnnouncement`, `mutedAnnouncement`, `unmutedAnnouncement`, this library's additions) and the message shown where the browser cannot play audio. Keys left out keep their English default.
     */
    locales?: Partial<AudioPlayerLocales>;
    /**
     * Starts the track again from the beginning when it reaches the end, so it never ends: `onWppEnded` does not fire.
     */
    loop?: boolean;
    /**
     * Emitted when playback reaches the end of the track (not with `loop`).
     */
    onWppEnded?: (event: WppAudioPlayerCustomEvent<void>) => void;
    /**
     * Emitted when playback pauses: from the pause button, Space, the `pause()` method or the browser.
     */
    onWppPause?: (event: WppAudioPlayerCustomEvent<void>) => void;
    /**
     * Emitted when playback starts: from the play button, Space, the `play()` method or `autoplay`.
     */
    onWppPlay?: (event: WppAudioPlayerCustomEvent<void>) => void;
    /**
     * Emitted when the playback speed changes, from the speed menu or a new `playbackRate`.
     */
    onWppPlaybackRateChange?: (event: WppAudioPlayerCustomEvent<AudioPlayerRateEventDetail>) => void;
    /**
     * Emitted as the playback position moves - a few times a second while playing, and on a seek - with the position and the track's length, in seconds.
     */
    onWppTimeUpdate?: (event: WppAudioPlayerCustomEvent<AudioPlayerTimeEventDetail>) => void;
    /**
     * Emitted when the volume changes - from the slider, the arrow keys, mute (M or the button) or a new `volume` - with the volume, clamped to 0-1, and whether it is muted (0).
     */
    onWppVolumeChange?: (event: WppAudioPlayerCustomEvent<AudioPlayerVolumeEventDetail>) => void;
    /**
     * The playback speed, shown on the speed button (`1.0x`). Selecting a speed in the menu changes it.
     */
    playbackRate?: number;
    /**
     * The speeds the menu offers, one pill each, labelled as on the button (`0.5x`, `1.25x`). Default `[0.5, 1, 1.25, 1.5, 2]`.
     */
    playbackRates?: number[];
    /**
     * How much the browser loads before playback is requested. `'auto'`: the whole file, if it can. `'metadata'`: only what gives the length, so the total time shows. `'none'`: nothing - the total time reads `00:00` until the track plays.
     */
    preload?: 'auto' | 'metadata' | 'none';
    /**
     * The audio file's URL. Several URLs are fallbacks: the browser plays the first it can. A new value loads the new track, from its start.
     */
    src?: string | string[];
    /**
     * The MIME type of each `src`, matched by index (`'audio/ogg; codecs=opus'`): the browser skips a source it cannot play without downloading it. Leave it out rather than guess - a wrong type skips a source the browser could have played.
     */
    type?: AudioSourceType | AudioSourceType[];
    /**
     * The volume, from `0` (muted) to `1`; values outside are clamped. The slider, the Up/Down arrow keys and mute change it; muting sets 0 and unmuting restores the volume before.
     */
    volume?: number;
}
/**
 * The component's props: its own props (`JSX.WppAudioPlayer`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppAudioPlayerProps extends WppAudioPlayerOwnProps, Omit<WppBaseProps<HTMLWppAudioPlayerElement>, keyof WppAudioPlayerOwnProps> {
}
/** The own props as the element exposes them (`Components.WppAudioPlayer`). */
interface WppAudioPlayerElementProps {
    /**
     * Contains the WppAudioPlayer `aria-` props.
     */
    ariaProps: AriaProps;
    /**
     * If `true`, playback starts as soon as the track's metadata is loaded. Browsers may block autoplay until the user has interacted with the page.
     */
    autoplay: boolean;
    /**
     * Defines the component locale types.
     */
    locales: Partial<AudioPlayerLocales>;
    /**
     * If `true`, the track starts again from the beginning when it reaches the end.
     */
    loop: boolean;
    /**
     * Defines the current playback speed. Mutable, so selecting a speed in the menu updates it.
     */
    playbackRate: number;
    /**
     * Defines the playback speeds offered by the playback speed menu.
     */
    playbackRates: number[];
    /**
     * Specifies the preferred loading behavior.  - `'auto'`: the browser loads the whole file when the page loads, if possible. - `'metadata'`: only the metadata (e.g. duration) is preloaded. - `'none'`: nothing is preloaded until playback is requested.
     */
    preload: 'auto' | 'metadata' | 'none';
    /**
     * Represents the source of the audio file. Several sources can be provided as fallbacks, the browser picks the first one it can play.
     */
    src: string | string[];
    /**
     * Optional MIME type hint for each audio source, e.g. `'audio/ogg; codecs=opus'`, matched to `src` by index. The browser only uses it to skip sources it cannot play without downloading them, so it mainly helps with fallback sources. Leave it out rather than guess: a wrong type makes the browser skip a source it could have played.
     */
    type?: AudioSourceType | AudioSourceType[];
    /**
     * Defines the current volume, from `0` (muted) to `1`. Mutable, so moving the volume slider updates it. Values outside that range are clamped.
     */
    volume: number;
}
/** The component's ref methods. */
interface WppAudioPlayerMethods {
    /**
     * Pauses the current track.
     * @return A promise that resolves when the track is paused.
     */
    pause(): Promise<void>;
    /**
     * Plays the current track. At the end of the track, playback starts over from the beginning.
     * @return A promise that resolves when the playback is requested.
     */
    play(): Promise<void>;
    /**
     * Moves the playback position to the given time, in seconds. The value is clamped to the boundaries of the track.
     * @param time - The playback position to move to, in seconds.
     * @return A promise that resolves when the position is applied.
     */
    seek(time: number): Promise<void>;
}
/** The event an `onWpp*` prop of `WppAudioPlayer` receives: its `detail`, dispatched on the element. */
export interface WppAudioPlayerCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppAudioPlayerElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppAudioPlayer`, this library's `JSX.WppAudioPlayer` (`docs/api/README.md` §1). */
        interface WppAudioPlayer extends WppAudioPlayerOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppAudioPlayer`); `HTMLWppAudioPlayerElement` extends it. */
        interface WppAudioPlayer extends Readonly<WppAudioPlayerElementProps>, WppAudioPlayerMethods {
        }
    }
}
declare global {
    /** What a `WppAudioPlayer` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppAudioPlayerElement extends WppElement<Components.WppAudioPlayer> {
    }
}
export {};
