# WppFileUploadItem: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppFileUploadItem` alone.

Kit and now: `WppFileUploadItem` / `wpp-file-upload-item` (unchanged)

**To do**

- Remove the field `isLoading` from `file` (`FileItemType` / `FileMetaData`); set `status: 'uploading'` instead.

**Differences from the kit**

- **An item with an error shows its name without its size**: the error message above, the name below. The kit showed the size after the name.
- **The error is cut where its line ends**: one line ending in an ellipsis, so an item with an error is 56 px tall; while cut it is a Tab stop and shows in full in a tooltip on hover or keyboard focus. The kit cut it after 140 characters, so a long error wrapped and the item grew.
- **The type icon ignores the extension's case**: `photo.PNG` shows the image icon; the kit showed the generic file icon.
- **The image thumbnail is decorative (`alt=""`)** in both variants; the kit's default variant had `alt="File Thumbnail"`.
- **A cut name, and a chat card's cut subtitle, is a Tab stop** while cut, before the remove button, its tooltip showing the whole text on keyboard focus as on hover. Text that fits adds no Tab stop. The kit's tooltip showed on hover only.
- **The remove button keeps focus when the file turns to an error**: it moves into the error's row with the focus. The kit's focus fell to the page.
