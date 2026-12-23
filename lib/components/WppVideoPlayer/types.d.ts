/**
 * The public types of `wpp-video-player` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
/**
 * Common MIME types for video sources
 */
export type VideoSourceType = 'video/mp4' | 'video/webm' | 'video/ogg' | 'video/quicktime' | 'video/x-msvideo' | 'video/x-ms-wmv' | 'video/x-flv' | 'video/x-matroska' | 'application/x-mpegURL' | 'application/dash+xml' | 'video/3gpp' | 'video/3gpp2' | 'video/mp2t' | string;
export type VideoSizeDimensions = {
    width: number | `${number}%`;
    height: number | `${number}%`;
};
export type VideoPlayerLocales = {
    notSupportedPlayer: string;
    hostAriaLabel: string;
    videoPlayerElement: string;
    videoStates: {
        playing: string;
        paused: string;
        idle: string;
    };
    controlsAriaLabel: string;
    /** Names the action the press performs: `play` while paused, `pause` while playing. */
    playPauseButtonArealLabels: {
        play: string;
        pause: string;
    };
    /** Caption button label while captions are off. */
    showCaptionsButtonAriaLabel: string;
    /** Caption button label while captions are on. */
    hideCaptionsButtonAriaLabel: string;
    volumeProgressLabel: string;
    /** Mute button label while the video has sound. */
    muteButtonAriaLabel: string;
    /** Mute button label while the video is muted. */
    unmuteButtonAriaLabel: string;
    /** Fullscreen button label while the player is inline. */
    enterFullscreenButtonAriaLabel: string;
    /** Fullscreen button label while the player is fullscreen. */
    exitFullscreenButtonAriaLabel: string;
    /** Names the seek slider (its `aria-label`). */
    videoProgressLabel: string;
    /** The seek slider's spoken value. `{current}` and `{total}` are replaced with clock times. */
    videoProgressValueText: string;
    /** Announced after a volume shortcut. `{value}` is replaced with the volume percentage. */
    volumeAnnouncement: string;
    mutedAnnouncement: string;
    unmutedAnnouncement: string;
    captionsOnAnnouncement: string;
    captionsOffAnnouncement: string;
    fullscreenOnAnnouncement: string;
    fullscreenOffAnnouncement: string;
    currentTimeAriaLabel: string;
    durationAriaLabel: string;
    languageMenuAriaLabel: string;
    keyboardShortcutsDescription: {
        title: string;
        playPause: string;
        backwardForward: string;
        volumeUpDown: string;
        captions: string;
        muteUnmute: string;
        fullscreen: string;
    };
};
export type JumpValues = {
    videoSkipTimeValue: number;
    volumeSkipValue: number;
};
export type CaptionValue = {
    label: string;
    kind: string;
    src: string;
    srclang: string;
    default?: boolean;
};
export type ControlPanelConfig = {
    showFullscreenButton?: boolean;
    showVolumeButton?: boolean;
    autoplay?: boolean;
    muted?: boolean;
    loop?: boolean;
};
/** The props of `wpp-video-player`, all optional — published as `JSX.WppVideoPlayer`. */
interface WppVideoPlayerOwnProps {
    /**
     * ARIA attributes for the player, a region - each key becomes its `aria-*` attribute. `label` names
     * it (default `locales.hostAriaLabel`, "Video player component"); `role` replaces `region`. Give
     * each player on a page its own label.
     */
    ariaProps?: AriaProps;
    /**
     * One captions track (`label`, `kind`, `src`, `srclang`, `default`). Adds a captions button to the
     * bar and the C key; the player draws the cues in white on dark boxes above the bar, while the
     * button is on. `default: true` starts with them on.
     */
    caption?: CaptionValue;
    /**
     * The bar's buttons and the playback. `showVolumeButton` (default `true`): the mute button and its
     * slider; `false` plays muted. `showFullscreenButton` (default `true`): the fullscreen button, F
     * and double click. `autoplay` (default `false`): plays muted on load, with no bar - the play/pause
     * button stays over the video, fading while it plays and the pointer rests, back on the pointer, a
     * key or focus; a click or Space on the video pauses it too. `loop` (default `false`):
     * starts over at the end. `muted`: starts muted.
     */
    controlPanelConfig?: ControlPanelConfig;
    /**
     * How far the keys move: Left and Right seek by `videoSkipTimeValue` seconds (default 5), Up and
     * Down change the volume by `volumeSkipValue` (default 0.05, 5%).
     */
    jumpValues?: JumpValues;
    /**
     * Every text the player shows or reads out - its labels, its states, the keyboard shortcuts, what
     * the M key did (`mutedAnnouncement`, `unmutedAnnouncement`, this library's additions), the message
     * for browsers without video - by key; each key left out stays in English. A nested key
     * (`videoStates`, `keyboardShortcutsDescription` ...) is replaced as a whole. `languageMenuAriaLabel`
     * is accepted, but not read.
     */
    locales?: Partial<VideoPlayerLocales>;
    /**
     * How much the browser loads before the video plays: `metadata` (the default), only its length and
     * size; `auto`, as much as it sees fit. Changes nothing on screen.
     */
    preload?: 'auto' | 'metadata';
    /**
     * The player's width and height: a number in px (default 640 x 360), or a percentage of its
     * container. The video keeps its proportions inside, letterboxed on the dark video area.
     */
    size?: VideoSizeDimensions;
    /**
     * The video's URL, or several - one per format, the browser playing the first it can (each with the
     * `type` at the same index). Changing it loads the new video.
     */
    src?: string | string[];
    /**
     * An image shown over the player, cover-fit, until the video starts; without one, a dark grey
     * surface.
     */
    thumbnail?: string;
    /**
     * The MIME type of `src` (default `video/mp4`), or one per URL of an array; a URL without a type
     * leaves it to the browser.
     */
    type?: VideoSourceType | VideoSourceType[];
}
/**
 * The component's props: its own props (`JSX.WppVideoPlayer`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppVideoPlayerProps extends WppVideoPlayerOwnProps, Omit<WppBaseProps<HTMLWppVideoPlayerElement>, keyof WppVideoPlayerOwnProps> {
}
/** The own props as the element exposes them (`Components.WppVideoPlayer`). */
interface WppVideoPlayerElementProps {
    /**
     * Contains the WppVideo `aria-` props.
     */
    ariaProps: AriaProps;
    /**
     * Represents the text or content displayed as the caption.
     */
    caption?: CaptionValue;
    /**
     * Configuration object for the control panel settings.  If set autoplay to `true`, the control bar will not be visible. `muted` and `loop` property on <video> tag will be set to true as default.
     */
    controlPanelConfig: ControlPanelConfig;
    /**
     * Defines the jump values for the video progress bar and volume bar.
     */
    jumpValues: JumpValues;
    /**
     * Defines the component locale types.
     */
    locales: Partial<VideoPlayerLocales>;
    /**
     * Specifies the preferred loading behavior.  - `'auto'`: Indicates that the browser should load the entire media content when the page loads, if possible. - `'metadata'`: Indicates that only the metadata (e.g., length, track list) should be preloaded.
     */
    preload: 'auto' | 'metadata';
    size: VideoSizeDimensions;
    /**
     * Represents the source of a resource.
     */
    src: string | string[];
    /**
     * Represents the thumbnail of the video.
     */
    thumbnail?: string;
    /**
     * Represents the type of video source.
     */
    type: VideoSourceType | VideoSourceType[];
}
/** The component's ref methods. */
interface WppVideoPlayerMethods {
    /**
     * Pauses the video playback.
     * @return A promise that resolves when the video is successfully paused.
     */
    pause(): Promise<void>;
    /**
     * Plays the current video using the video player reference if it is available.
     * @return A promise that resolves when the video begins playback.
     */
    play(): Promise<void>;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppVideoPlayer`, this library's `JSX.WppVideoPlayer` (`docs/api/README.md` §1). */
        interface WppVideoPlayer extends WppVideoPlayerOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppVideoPlayer`); `HTMLWppVideoPlayerElement` extends it. */
        interface WppVideoPlayer extends Readonly<WppVideoPlayerElementProps>, WppVideoPlayerMethods {
        }
    }
}
declare global {
    /** What a `WppVideoPlayer` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppVideoPlayerElement extends WppElement<Components.WppVideoPlayer> {
    }
}
export {};
