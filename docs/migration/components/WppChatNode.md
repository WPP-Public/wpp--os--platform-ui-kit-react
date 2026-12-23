# WppChatNode: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppChatNode` alone.

Kit and now: `WppChatNode` / `wpp-chat-node` (unchanged)

**To do**

- Prop `models` → `modelOptions`.
- Prop `selectedModel` → `model`.
- Remove prop `selectedModelId`: use `model`.
- `size` values: `s` → `sm`, `m` → `md` (the root keeps its `wpp-size-s` / `wpp-size-m` classes).
- Remove prop `titleIcon` and slot `left-icon` (no replacement): the header always shows the Service icon.
- Remove locale keys `likeMessageAction`, `dislikeMessageAction` and `regenerateMessageAction` (not used).
- `ChatNodeModel`: remove `icon`; set `logo` instead (without one, the model's avatar shows the initials of its `label`).
- A Settings button now always shows after `+`: its click fires `onWppActionClick` with `{ icon: 'wpp-icon-gear', label }` (`label` from `locales.settingsAction`, new, default 'Settings'). Make sure the app's handler tolerates it.
- Optional new props: `errorMessage`, `onWppDismissError`.

**Differences from the kit**

- **The node is a group named by its title**: the root is `role="group"`, named by `nodeTitle` (`aria-labelledby` its title; `aria-label` at size `sm`, which shows no title), unless the app gives its own `aria-label`, `aria-labelledby` or `role`. The kit's node had no role or name.
- **Focus stays in the node**: when a focused Stop or Re-run is hidden or replaced, and after Send is pressed, focus moves to the message field. The kit's left it on the page or on the button.
- **Enter does not send while an input method composes or while a response is on its way.** The kit's sent the half-composed text, and sent again during a response.
- **A title cut by the header is a Tab stop**, the node's first, and focusing it opens its tooltip with the whole title. The kit's title was never focusable.
- **A scrolling body is a Tab stop**: once the messages scroll, the body takes focus, so the arrow keys and Page Up / Page Down scroll it, and it is a `region` named by `nodeTitle`.
- **New content scrolls the body only near its bottom**: an added message or streamed chunk scrolls down only when the reader is within 32 px of the bottom; the user's own sent message always scrolls into view. The kit's scrolled to the bottom on every message and chunk.
- **The model selector is named and described apart**: the button is named by `locales.modelSelectorLabel` ("Select model") and described (`aria-describedby`) by the selected model's label, then its reasoning and verbosity levels when set. The kit's read "Select model" and the logo's alternative text.
- **The menus' rows read their labels only** (their logos hidden from screen readers), and each menu is named by the button that opens it. The kit's rows also read the logo, and its menus had no name.
- **The `+` button keeps `aria-haspopup="menu"` and its `aria-expanded`** across re-renders; the kit's lost both on the next render.
- **The messages are a list**: each message is a list item beginning with a visually hidden "You" or "Assistant" (`userMessageLabel`, `assistantMessageLabel`), and the avatars beside them are hidden from screen readers. The kit's messages were unstructured text.
- **The response is announced**: a polite `role="status"` region says "Generating response" when a response starts (a send, `isLoading`) and "Response ready" when it ends (`responseGeneratingAnnouncement`, `responseReadyAnnouncement`), and the body is `aria-busy` meanwhile; nothing is said for each chunk, nor when Stop or the 30 s wait ends it. The kit announced neither.
- **The token count button is named by `locales.tokenCountTemplate`** (`'{label} {count}'` by default, "Token usage 30,000" as the kit's), so a language can reorder it; `onWppMessageActionClick`'s action still carries `tokenCountLabel` as its label.
- **Size `sm` shows the processing state**: while `isLoading` is set, or after a send until the first words of the response (or Stop, or 30 s), it draws the loading halo and shows Stop in place of Send, announces the response and ignores Enter, as size `md` does. The kit's `s` showed neither, so a response could not be stopped from it.
- **`wppMic` reports every stop**: `{ isRecording: false }` is also emitted when a send stops the microphone, when the node is removed while listening, and when the recogniser refuses to start (the microphone then stays idle). The kit's stopped silently on a send or removal, and stayed "recording" after a refused start.
- **A changed `locales.audioLanguage` is used**: at once, or at the next start when it changes while listening. The kit's kept the language it was created with.
- **A level set with a new model is kept**: when the app changes `model` and sets `selectedReasoning` or `selectedVerbosity` in the same render, that level is used, and no event fires for it. The kit's result depended on the order its wrapper set the props in.
- **Children added later stay in the body**: default-slot children that arrive after the first render show in the messages body. The kit's placed them after its card.
- **Text direction**: the title, the message field and each bubble are `dir="auto"`, and the layout mirrors in right-to-left. The kit's mirrored nothing, and its title followed the page's direction.
- **Error state** (`errorMessage`, new): a message puts a 1 px negative border round the node (not while loading) and shows the message in an error `WppChatAlert` above the chat bar, announced with the node's title (`locales.errorAnnouncement`, `'{nodeTitle} error:'`). At size `md` the error icon shows in the header, and the alert's close button (`locales.dismissErrorAction`, 'Dismiss error message') dismisses it and fires `onWppDismissError`; the icon then holds the message in a tooltip and is a Tab stop. At size `sm` the alert has no close button and stays until `errorMessage` is cleared. A new message shows the alert again. A message longer than two lines is cut with an ellipsis and shown whole in a tooltip, and is then a Tab stop.
