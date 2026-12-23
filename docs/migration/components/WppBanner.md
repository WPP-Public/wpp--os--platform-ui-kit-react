# WppBanner: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppBanner` alone.

Kit and now: `WppBanner` / `wpp-banner` (unchanged)

**To do**

- Nothing beyond §2–§3.

**Differences from the kit**

- **A hidden banner is hidden from everyone**: once it has collapsed with `show` false, it is `visibility: hidden`, so screen readers skip its message and its buttons leave the tab order. The kit's collapsed banner stayed readable and focusable.
- **The close button's name can be translated**: `locales` (`BannerLocalesType`, `{ close }`, optional); the default is the kit's fixed `'close banner'`.
