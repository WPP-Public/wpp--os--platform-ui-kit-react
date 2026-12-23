# WppToast: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppToast` alone.

Kit and now: `WppToast` / `wpp-toast` (unchanged)

**To do**

- Optional new props: `locales` (`ToastLocalesType`, `{ close }`): the close button's name, the kit's fixed `'Remove message'` by default.

**Differences from the kit**

- **The countdown pauses while the pointer is on the toast or focus is in it, and Escape closes it** (not the `chat` variant); the kit's paused only for a toast with a custom icon under the pointer, and no key closed it.
- **Announced by its text alone, politely unless it is an error or a warning**: the header and message are read from a live region before the text, `role="status"` for `success` and `information`, `role="alert"` for `error` and `warning`. The kit's whole toast was an `alert` of every type, reading its buttons' names with the text.
- **The custom image is decorative** (`alt=""`); the kit's was announced as "custom-logo".
