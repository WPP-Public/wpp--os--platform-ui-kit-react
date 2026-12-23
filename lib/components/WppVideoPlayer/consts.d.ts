import type { ControlPanelConfig, JumpValues, VideoPlayerLocales, VideoSizeDimensions } from './types.js';
/** Every `preload`, checked against the `preload` prop's type both ways: the story's options, the tests' loop. */
export declare const VIDEO_PLAYER_PRELOADS: readonly ["auto", "metadata"];
/** The default `size`: 640 x 360 px. */
export declare const VIDEO_PLAYER_DEFAULT_SIZE: VideoSizeDimensions;
/** The default `jumpValues`: the arrow keys move 5 seconds, or 5% of the volume. */
export declare const VIDEO_PLAYER_DEFAULT_JUMP_VALUES: JumpValues;
/** What `controlPanelConfig` falls back to, key by key. */
export declare const CONTROL_PANEL_DEFAULTS: Required<Omit<ControlPanelConfig, 'muted'>>;
/** Videos longer than an hour show their times as `HH:MM:SS`; shorter ones as `MM:SS`. */
export declare const SECONDS_IN_HOUR = 3600;
export declare const SECONDS_IN_MINUTE = 60;
/** How long the controls stay after the last pointer move or key while the video plays, in ms. No Figma node: the released timing. */
export declare const CONTROLS_HIDE_DELAY = 5000;
/** How long the volume slider stays open after the pointer or the focus leaves it, in ms. No Figma node: the released timing. */
export declare const VOLUME_SLIDER_HIDE_DELAY = 300;
/** How long a keyboard volume change shows the slider for, in ms. No Figma node: the released timing. */
export declare const VOLUME_SLIDER_REVEAL_DELAY = 1000;
/** ARIA roles whose element Space activates, so the play/pause shortcut leaves Space to them. */
export declare const SPACE_ACTIVATED_ROLES: string[];
/** The English texts, each replaced by the same key of `locales` (a nested one as a whole). */
export declare const VIDEO_PLAYER_LOCALES_DEFAULTS: Required<VideoPlayerLocales>;
