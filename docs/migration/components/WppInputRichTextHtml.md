# WppInputRichTextHtml: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppInputRichTextHtml` alone.

Kit and now: `WppRichtextHtml` / `wpp-richtext-html` → `WppInputRichTextHtml` / `wpp-input-rich-text-html`

**To do**

- Rename `WppRichtextHtml` → `WppInputRichTextHtml` (and `HTMLWppRichtextHtmlElement` → `HTMLWppInputRichTextHtmlElement`, `JSX.WppRichtextHtml` / `Components.WppRichtextHtml`, root class `.wpp-richtext-html` → `.wpp-input-rich-text-html`).

**Differences from the kit**

- **The value is sanitised before it shows**: scripts, event-handler attributes (`onerror`, `onclick` …) and `javascript:` URLs are removed (DOMPurify), and an image with no `alt` gets `alt=""`. The kit wrote the value into the page as it was. What the editor writes stays: formatting, the `ql-*` classes, inline styles, images and videos (data URIs too) and links opening in a new tab. Nothing is shown when rendered on a server.
- **No styles outside it**: the kit's common styles styled every `.ql-editor`, `.ql-size-*` and `.ql-syntax` on the page; now they style its own content only (see [`WppInputRichTextCommonStyles`](./WppInputRichTextCommonStyles.md)).
