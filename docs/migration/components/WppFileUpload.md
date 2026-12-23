# WppFileUpload: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppFileUpload` alone.

Kit and now: `WppFileUpload` / `wpp-file-upload` (unchanged)

**To do**

- Prop `maxMessageLength` → `maxHelperTextLength`.
- Prop `message` → `helperText`.
- Prop `messageType` → `helperTextType`.
- Remove the field `isLoading` from the items of `value` (`FileItemType` / `FileMetaData`); set `status: 'uploading'` instead.

**Differences from the kit**

- **`wppBlur` fires once, when focus leaves the upload**, as `wppFocus` fires when it enters. The kit also fired it each time focus left a file's remove button, though focus stayed inside.
- **The drop area fits its container**: its border is inside its width, so it is 2 px narrower and shorter than the kit's, whose border sat outside a `width: 100%` box.
- **A file's error is drawn as `WppFileUploadItem`'s**: the error above the name, without the size ([WppFileUploadItem](./WppFileUploadItem.md)).
