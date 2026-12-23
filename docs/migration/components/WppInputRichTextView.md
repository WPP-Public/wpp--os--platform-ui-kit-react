# WppInputRichTextView: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppInputRichTextView` alone.

Kit and now: `WppRichtextView` / `wpp-richtext-view` → `WppInputRichTextView` / `wpp-input-rich-text-view`

**To do**

- Rename `WppRichtextView` → `WppInputRichTextView` (and `HTMLWppRichtextViewElement` → `HTMLWppInputRichTextViewElement`, `JSX.WppRichtextView` / `Components.WppRichtextView`, root class `.wpp-richtext-view` → `.wpp-input-rich-text-view`).
- Remove prop `preserveWhitespace` (no replacement: `markdown` always keeps whitespace).
- Page content that relied on the kit's page-wide `.ProseMirror` / `.ql-size-*` rules must be styled by the app.

**Differences from the kit**

- **A new `format` reads the value again**: the kit's kept reading the value in the format it was first given.
- **The content area is padded 9 px above and below and 12 px at the sides**, in the theme's `body-sm-base` text, as the editor's; the kit's used 12 px and 15 px in the page's font, so the view is now shorter.
- **List bullets and an attachment's paperclip are not read out** by screen readers; the kit's read each bullet ("•") and the paperclip.
- **No styles outside it**: the kit put its stylesheet into the page, so its rules reached any `.ProseMirror` and `.ql-size-*` there; now they style its own content only.

**Props kept that do nothing**: `modules`, `name`, `strict`.
