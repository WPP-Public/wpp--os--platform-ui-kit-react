# WppBasicNode: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppBasicNode` alone.

Kit and now: `WppBasicNode` / `wpp-basic-node` (unchanged)

**To do**

- Nothing beyond §2–§3.

**Differences from the kit**

- **A scrolling body is a Tab stop**: once the body scrolls, it takes focus, so the arrow keys and Page Up / Page Down scroll it, and it is a `region` named by `nodeTitle`. The kit's body could only be scrolled with a pointer.
- **A title cut by the header is a Tab stop**: while it is cut, it is the node's first Tab stop, and focusing it opens its tooltip with the whole title; a title that fits is not focusable. The kit's title was never focusable.
- **The footer's Settings button draws `WppIconTune`**, where the kit drew a gear. Its `wppActionClick` detail is unchanged, `{ icon: 'wpp-icon-gear', label }`, so a handler needs no change; only a test that looks for the gear icon inside the button does.
