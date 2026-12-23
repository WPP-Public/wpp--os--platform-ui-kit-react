# WppVideoPlayer: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppVideoPlayer` alone.

Kit and now: `WppVideoPlayer` / `wpp-video-player` (unchanged)

**To do**

- Remove locale key `playButtonAriaLabel` (deprecated); set `playPauseButtonArealLabels` instead, which names the press's action: `play` while paused, `pause` while playing.
- Remove locale key `captionButtonAriaLabel` (deprecated); set `showCaptionsButtonAriaLabel` and `hideCaptionsButtonAriaLabel` instead.
- Remove locale key `volumeButtonAriaLabel` (deprecated); set `muteButtonAriaLabel` and `unmuteButtonAriaLabel` instead.
- Remove locale key `fullscreenButtonAriaLabel` (deprecated); set `enterFullscreenButtonAriaLabel` and `exitFullscreenButtonAriaLabel` instead.
- Remove locale key `videoProgressAriaLabel` (deprecated); set `videoProgressLabel` instead, which names the seek slider.
- Remove locale key `videoCaptionsAriaLabel` (deprecated; no replacement: the captions are not a named region).

**Differences from the kit**

- **The controls bar stays while keyboard focus is on it**: while the video plays, it fades out 5 seconds after keyboard focus leaves its controls, and the pointer leaving the player hides it only then too. A click's focus does not hold it, and a paused video's bar stays. The kit's held the bar for any focus but hid it at once when the pointer left the player, and its fade-out timer kept running after a pause.
- **A faded-out bar stays in reach**: its controls stay in the Tab order and readable by screen readers, and the bar comes back when one of them takes focus; faded, it lets pointer clicks through. The kit's faded bar was `inert` and hidden from screen readers, with one Tab stop on the player to bring it back.
- **The keyboard shortcuts describe the controls**: their list is the controls group's description, and the group names its keys in `aria-keyshortcuts`. The kit's list was screen-reader text in the page.
- **The sliders are named by `aria-label`**: the seek slider by `locales.videoProgressLabel`, the volume slider by `locales.volumeProgressLabel`, with no hidden `<label>` (whose text the kit's also exposed beside the sliders) and no fixed `volume-slider` id.
- **The seek bar's input is 24 px tall**, centred on the 4 px bar it draws, so it is easier to hit; the kit's input was the bar's 4 px.
- **Every `ariaProps` key reaches the player's group** as an `aria-*` attribute, `label` naming it and `role` replacing `group`; the kit read `label` and `role` only.
- **Any `thumbnail` URL shows**: it is set as a quoted CSS `url()`, so a URL with parentheses, spaces or quotes still works; the kit's showed the grey surface instead.
- **A new `src` loads the new video**: changing `src` or `type` loads the new sources at once, resetting the play button, times and seek bar; the kit's kept playing the first video until the page reloaded.
- **An empty `src` renders no `<source>`**: the default `''` (or an empty array entry) renders none; the kit's `<source src="">` made the browser request the page itself as video.
- **A refused play shows the play button again** (no playable source, or `play()` without a user gesture); the kit's stayed "playing" with nothing playing.
- **Focus moves only when it would be lost**: starting from the big play button, which disappears, moves focus to the controls (to the video, with autoplay), as the kit's did; an app's `play()` leaves focus where it is, where the kit's took it into the player. Leaving fullscreen keeps focus where it is, bringing it back to the controls only if it was lost; the kit's handed it back to what had it when fullscreen was entered, and not at all when fullscreen was left with Escape.
- **Escape on the volume slider closes it and focuses the mute button with its focus ring** (through its `setFocus()`); the kit's focus showed no ring.
- **The M, F and C shortcuts follow the letter typed**, in either case and on any keyboard layout; the kit's read the key's US position (`event.code`). Space and the arrow keys are unchanged.

**Props kept that do nothing**: `locales.languageMenuAriaLabel` (accepted, as the kit's, but not read).
