# WppInputRichText: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppInputRichText` alone.

Kit and now: `WppRichtext` / `wpp-richtext` → `WppInputRichText` / `wpp-input-rich-text`

**To do**

- Rename `WppRichtext` → `WppInputRichText` (and `HTMLWppRichtextElement` → `HTMLWppInputRichTextElement`, `WppRichtextCustomEvent` → `WppInputRichTextCustomEvent`, `JSX.WppRichtext` / `Components.WppRichtext` → `JSX.WppInputRichText` / `Components.WppInputRichText`, root class `.wpp-richtext` → `.wpp-input-rich-text`).
- Prop `charactersLimit` → `characterLimit`.
- Prop `maxMessageLength` → `maxHelperTextLength`.
- Prop `message` → `helperText`.
- Prop `messageType` → `helperTextType`.
- Remove prop `preserveWhitespace` (deprecated; no replacement: markdown always keeps whitespace).
- Types: `RichtextLocales` → `InputRichTextLocales`, `RichtextUploadCallbackItem` → `InputRichTextUploadCallbackItem`, `RichtextUploadTypes` → `InputRichTextUploadTypes`, `RichtextValue` → `InputRichTextValue`, `RichtextChangeEventDetail` → `TiptapChangeEventDetail`, `RichtextSelectionChangeEventDetail` → `TiptapSelectionChangeEventDetail`, `RichtextUploadRequestEventDetail` → `TiptapUploadRequestEventDetail`.
- Constants (exported from the entry): `RICHTEXT_UPLOAD_REQUEST_EVENT` → `INPUT_RICH_TEXT_UPLOAD_REQUEST_EVENT`, `richtextUploadTypes` → `inputRichTextUploadTypes` (the event string, `'upload-request'`, is unchanged).
- `wppSelectionChange`'s `range` and `oldRange` (`TiptapRange`) no longer carry `index` (use `from`) or `length` (use `to - from`).
- Page content that relied on the kit's page-wide `.ProseMirror`, `.ql-toolbar`, `.ql-tooltip` or `.ql-size-*` rules must be styled by the app: the component's styles now reach only its own content.

**Differences from the kit**

- **Stored values need no conversion**: `value` is read and written in each `format` as the kit did, the HTML byte for byte (Quill's `ql-size-*`, `ql-float-*`, `ql-indent-*` classes, `a.ql-attachment`, `<li>text</li>` lists, `<p><br></p>` empty lines), so values saved by either load in the other. The same holds for `WppInputRichTextView` and `WppInputRichTextHtml`.
- **The value is submitted with a surrounding form under `name`** (a hidden input, rendered when `name` is set); the kit's hidden input had no `name`.
- **A toolbar in the `editor-toolbar` slot replaces the built-in one**; the kit showed both, its own above.
- **`bounds`, `scrollingContainer` and `strict` do nothing** (not read).
- **The text area is a named, described multi-line text box**: named by the label, or `locales.editorLabel` ("Rich text editor") without one (never by the placeholder); described by the message and the counter; marked required, invalid (an `error` message) and disabled. There is no second, hidden text box for screen readers.
- **The toolbar is one Tab stop** (arrow keys, Home and End move between its controls, the arrows reversed in right-to-left text); each button is named from `locales.toolbarActions` and shows that name as a tooltip, and a format's button carries `aria-pressed`. A button activated from the keyboard keeps focus; pressed with the mouse, the caret stays in the text.
- **The size menu's sizes are `menuitemradio`**, the size in use checked; its button is named `locales.fontSizeLabel` plus the size shown ("Font size S").
- **The link box opens with Mod+K** as well as the Link button; its texts come from `locales`; Escape closes it, focus going back to where it came from.
- **The counter is described and announced**: reaching `warningThreshold` and passing `characterLimit` are each announced once (`locales.characterLimitWarning`, `characterLimitError`), and its numbers are formatted for the page's language ("1.200" in German).
- **The image controls** (shown for an image selected as a whole, from the keyboard too) are named by `locales.imageAlignLeft`, `imageAlignCenter`, `imageAlignRight`, `imageDelete`, and close on Escape; resizing stays mouse-only.
- **A task item's checkbox is named "Task: <its text>"** (`locales.taskItemLabel`).
- **An upload in progress is marked busy** (`aria-busy`), its spinner and error sign hidden from screen readers; list bullets and an attachment's paperclip are not read out.
- **New optional locale keys**, defaulting to the kit's English: `linkEnterLabel`, `linkVisitLabel`, `linkSave`, `linkEdit`, `linkDelete`, `imageAlignLeft`, `imageAlignCenter`, `imageAlignRight`, `imageDelete`, `taskItemLabel`.
- **Right-to-left text is laid out from the right**: with no alignment set, "align right" shows as on; list markers, indents, a quote's mark and the placeholder start on the right. A paragraph's indent is still stored as `margin-left`.
- **Undo and Redo are disabled with nothing to undo or redo**, and the initial value cannot be undone (the kit's Undo emptied the editor).
- **An `attachment` upload becomes a link to the file**, named by it; the kit made every upload but a video an image.
- **A new `placeholder` shows**; the kit kept its first one.
- **Clicking outside onto nothing focusable emits `wppBlur`** and ends the active state; the kit never emitted it then.
- **Upload previews' object URLs are released** when the upload ends or the editor goes.
- **`modules` that is not JSON leaves the editor working** with the default toolbar and a console error; the kit's editor never loaded.
