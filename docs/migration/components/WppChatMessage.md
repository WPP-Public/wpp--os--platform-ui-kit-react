# WppChatMessage: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppChatMessage` alone.

Kit and now: `WppChatConversationMessage` / `wpp-chat-conversation-message` → `WppChatMessage` / `wpp-chat-message`

**To do**

- Rename `WppChatConversationMessage` → `WppChatMessage` (and `HTMLWppChatConversationMessageElement` → `HTMLWppChatMessageElement`, `WppChatConversationMessageCustomEvent` → `WppChatMessageCustomEvent`, `JSX.WppChatConversationMessage` / `Components.WppChatConversationMessage`, root class `.wpp-chat-conversation-message` → `.wpp-chat-message`).
- Remove prop `menuContextListItems`: the footer has no overflow menu now; put an extra action in `actionButtonsConfig`.
- Remove prop `sourcesActionConfig`: set `tokenCount` instead.
- Remove props `assistantAvatarConfig` and `userAvatarConfig` (no replacement): no avatar is drawn beside a message.
- Types: `ChatConversationMessageAction` → `ChatMessageAction`, `ChatConversationMessageActionClickDetail` → `ChatMessageActionClickDetail`, `ChatConversationMessageLocales` → `ChatMessageLocales`.
- Read the speaker from the app's own data: the element's `role` property is the ARIA role `group`, not `user` / `assistant`.

**Differences from the kit**

- **Each message says who sent it**: its group is named by `ChatMessageLocales`' `userMessageLabel` / `assistantMessageLabel` (new, optional; "You" / "Assistant"), unless the app gives it an `aria-label` or `aria-labelledby`. The kit's group was unnamed.
- **The image download button is named and shows on keyboard focus**: named by `locales.downloadImageAction` (new, optional; "Download image"), and visible when focused, as on hover. The kit's had no name and stayed invisible while focused.
- **A code block's copy button is a keyboard-reachable 32 px `WppActionButton`**, named by `locales.copyAction` and described by the block's language, visible on focus. The kit's was a 16 px icon no keyboard could reach, with no name.
- **Streaming text shows no HTML tags**: while a response streams, the text after its last whole block drops its tags and keeps their text, as the finished message does. The kit's showed the tags as text until the message completed.
- **The footer sits 12 px below the message**, where the kit's sat 20 px below, so each response is 8 px shorter.
- **A request's bubble is at most 520 px wide**, at least 76 px from the left edge; the kit's left 56 px, so its bubble could be 44 px wider.
