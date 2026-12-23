# WppAudioPlayer: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppAudioPlayer` alone.

Kit and now: `WppAudioPlayer` / `wpp-audio-player` (unchanged)

**To do**

- Nothing beyond §2–§3.

**Differences from the kit**

- **A new `src` or `type` loads the new track at once**, from its start, and the times and seek bar reset. The kit's kept playing the old track until the page reloaded.
- **An empty `src`** (the default `''`, or an empty entry of an array) renders no `<source>`. The kit's rendered `<source src="">`, which made the browser request the page itself as audio.
- **A player whose `volume` starts at `0` loads muted** (`muted` set on the audio), so the browser allows `autoplay` with `volume={0}`. The kit's muted only on a later change to 0, so that autoplay was blocked.
- **Every `ariaProps` key reaches the player's group** as its `aria-*` attribute. The kit read only `role` and `label`.
- **The group lists its keyboard shortcuts** in `aria-keyshortcuts` (Space, the arrow keys, Home, End, M).
- **Escape on the volume slider** closes it and moves focus back to the mute button, with its keyboard focus ring (the kit's showed no ring).
- **A shortcut's effect is announced** through a polite `role="status"` region: "Playing", "Paused", "Muted", "Unmuted" (`AudioPlayerLocales`' `playingAnnouncement`, `pausedAnnouncement`, `mutedAnnouncement`, `unmutedAnnouncement`, optional), the new time for the arrows, Home and End (`currentTimeAriaLabel`), the new volume for Up and Down (`volumeProgressLabel`). Nothing is said for a click, nor when the focused slider announces its own value. The kit announced nothing.
- **Accessible names**: each timer (`role="timer"`) is named by its label alone ("Current time"), its text the time, where the kit's name repeated the time; the volume slider is named by `aria-label` (`locales.volumeProgressLabel`), where the kit's hidden `<label>` was also read as text; the speed menu's radio group is named by `locales.playbackRateButtonAriaLabel` ("Playback speed"), where the kit's was unnamed.
- **The buffered part is drawn once the duration is known**: it is measured on `loadedmetadata` and `durationchange` as well as `progress`. The kit's could stay empty with the track already loaded.
