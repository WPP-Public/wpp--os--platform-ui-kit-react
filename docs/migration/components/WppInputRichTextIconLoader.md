# WppInputRichTextIconLoader: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppInputRichTextIconLoader` alone.

Kit and now: `WppRichtextIconLoader` / `wpp-richtext-icon-loader` → `WppInputRichTextIconLoader` / `wpp-input-rich-text-icon-loader`

**To do**

- Rename `WppRichtextIconLoader` → `WppInputRichTextIconLoader` (and `HTMLWppRichtextIconLoaderElement` → `HTMLWppInputRichTextIconLoaderElement`, `JSX.WppRichtextIconLoader` / `Components.WppRichtextIconLoader`, root class `.wpp-richtext-icon-loader` → `.wpp-input-rich-text-icon-loader`). The element is no longer needed (the editor imports its icons) and can be removed instead.

**Differences from the kit**

- **It renders nothing inside**: the kit's held a hidden list of the editor's icon elements so their code loaded early. Now it is an empty, hidden, sizeless `span` with `aria-hidden="true"`.
