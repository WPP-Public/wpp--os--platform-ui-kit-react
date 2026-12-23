# WppChat: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppChat` alone.

Kit and now: `WppChatConversation` / `wpp-chat-conversation` → `WppChat` / `wpp-chat`

**To do**

- Rename `WppChatConversation` → `WppChat` (and `HTMLWppChatConversationElement` → `HTMLWppChatElement`, `WppChatConversationCustomEvent` → `WppChatCustomEvent`, `JSX.WppChatConversation` / `Components.WppChatConversation`, root class `.wpp-chat-conversation` → `.wpp-chat`).
- Remove props `assistantAvatarConfig` and `userAvatarConfig` (no replacement: no avatar is drawn beside a message), and the type `AvatarConfig` they used.
- `chatInputConfig` (`ChatInputConfig`, the props of `WppChatInput`) takes `WppChatInput`'s renames and removals: `models` → `modelOptions`, `selectedModel` → `model`, `size` values `s` → `sm` and `m` → `md`; remove `charactersLimit`, `enableAttach`, `placeholder`, `textareaAriaLabel`, `textareaId`, `textareaName` and `withSelect` (each one's replacement: [`WppChatInput`](./WppChatInput.md)).
- `ChatMessage` (each entry of `messages`): remove `menuContextListItems` (put an extra action in `actionButtonsConfig`) and `sourcesActionConfig` (set `tokenCount` instead).
- `ActionButtonDataConfig`: remove `text` (only used by the removed `sourcesActionConfig`).

**Differences from the kit**

- **It draws no frame**: the kit's 1 px border, 8 px corners and 10 px padding are gone, so the messages and the input fill the component's box (20 px wider than inside the kit's frame).
- **It opens at the newest message**: rendered with a history in `messages`, it scrolls to the end, as on every change of `messages`. The kit's scrolled only on a change, so a conversation opened at its oldest message.
- **Its messages are `WppChatMessage`s and its input a `WppChatInput`**, with those components' differences ([`WppChatMessage`](./WppChatMessage.md), [`WppChatInput`](./WppChatInput.md)); the messages' new texts are set through this component's `locales`.
