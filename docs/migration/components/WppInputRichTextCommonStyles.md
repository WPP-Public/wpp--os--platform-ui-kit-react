# WppInputRichTextCommonStyles: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppInputRichTextCommonStyles` alone.

Kit and now: `WppRichtextCommonStyles` / `wpp-richtext-common-styles` → `WppInputRichTextCommonStyles` / `wpp-input-rich-text-common-styles`

**To do**

- Rename `WppRichtextCommonStyles` → `WppInputRichTextCommonStyles` (and `HTMLWppRichtextCommonStylesElement` → `HTMLWppInputRichTextCommonStylesElement`, `JSX.WppRichtextCommonStyles` / `Components.WppRichtextCommonStyles` → `JSX.WppInputRichTextCommonStyles` / `Components.WppInputRichTextCommonStyles`, root class `.wpp-richtext-common-styles` → `.wpp-input-rich-text-common-styles`).
- If the app rendered it to style HTML of its own, show that HTML with `WppInputRichTextHtml` or style it in the app.

**Differences from the kit**

- **It adds no styles to the page**: it renders an empty `span`. The kit's put one stylesheet into the document, styling every `.ql-editor`, `.ql-size-*` and `.ql-syntax` on the page; each rich-text component now styles its own content under its own root.
