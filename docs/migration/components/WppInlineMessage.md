# WppInlineMessage: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppInlineMessage` alone.

Kit and now: `WppInlineMessage` / `wpp-inline-message` (unchanged)

**To do**

- `size` values: `s` → `sm`, `m` → `md`, `l` → `lg` (default `sm`).
- If the app set `--wpp-inline-message-*` variables or styled a `link` part, style the message's `a` element under `.wpp-inline-message` instead: neither is read (§3).

**Differences from the kit**

- **Sizes `md` and `lg` set their text on a 20 px line**, so they are shorter: one line at `md` is 28 px tall (the kit's 32 px).
