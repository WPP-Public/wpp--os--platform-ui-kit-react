# WppToastContainer: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppToastContainer` alone.

Kit and now: `WppToastContainer` / `wpp-toast-container` (unchanged)

**To do**

- Optional new props: `locales` (`ToastLocalesType`, `{ close }`), passed to each toast it shows: the close button's name, the kit's fixed `'Remove message'` by default.

**Differences from the kit**

- **`hideToast` slides the toast out**: the container gives the toast the class `wpp-hide` (the kit gave `hide`, which the toast ignored, so it stood still and then vanished), and it leaves after the same 500 ms. A toast still waiting in the queue when `hideToast` was called gets `wpp-hide` too as it shows. Timing, order and queue are unchanged.
