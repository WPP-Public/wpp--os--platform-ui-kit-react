# WppChatQuote: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppChatQuote` alone.

Kit and now: `WppChatReference` / `wpp-chat-reference` → `WppChatQuote` / `wpp-chat-quote`

**To do**

- Rename `WppChatReference` → `WppChatQuote` (and `HTMLWppChatReferenceElement` → `HTMLWppChatQuoteElement`, `WppChatReferenceCustomEvent` → `WppChatQuoteCustomEvent`, `JSX.WppChatReference` / `Components.WppChatReference` → `JSX.WppChatQuote` / `Components.WppChatQuote`, root class `.wpp-chat-reference` → `.wpp-chat-quote`).
- Types: `ChatReferenceLines` → `ChatQuoteLines`, `ChatReferenceLocales` → `ChatQuoteLocales`, `ChatReferenceType` → `ChatQuoteType`.

**Differences from the kit**

- **A cut file name or text is a Tab stop with a tooltip**: while a file name (one line) or a text (after `lines`) is cut, it shows in full in a tooltip on hover and on keyboard focus, and is a Tab stop before the close icon. Text that fits has neither.
- **The close icon is described by what it removes**: it keeps its name (`locales.removeLabel`, "Remove reference") and is described (`aria-describedby`) by the file's name or the quoted text, so several quotes' buttons can be told apart.
- **The thumbnail icon ignores the extension's case and leading dot**: `photo.PNG` or `fileExtension="png"` shows the image icon; the kit matched `.png` exactly and showed the generic file icon.
