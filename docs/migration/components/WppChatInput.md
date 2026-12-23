# WppChatInput: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppChatInput` alone.

Kit and now: `WppChatInput` / `wpp-chat-input` (unchanged)

**To do**

- Prop `models` → `modelOptions`.
- Prop `selectedModel` → `model`.
- `size` values: `s` → `sm`, `m` → `md`.
- Remove prop `charactersLimit` (no replacement).
- Remove prop `enableAttach`: the upload entry is always in the `+` menu.
- Remove prop `placeholder`: set `locales.placeholder`.
- Remove prop `textareaAriaLabel`: set `ariaProps.textarea.label`.
- Remove prop `textareaId`: set `htmlAttributes.textarea.id`.
- Remove prop `textareaName`: set `htmlAttributes.textarea.name`.
- Remove prop `withSelect` and slot `select`: the model selector is built from `modelOptions` (a child in `slot="select"` is no longer rendered).
- Optional new props: `onWppActionClick`.

**Differences from the kit**

- **A Settings button always shows after `+`**, disabled with the input and named by `locales.settingsLabel` (new, default 'Settings'); its click fires `onWppActionClick` with `{ id: 'settings', icon: 'wpp-icon-gear', label }`.
- **It is 248 to 720 px wide**, filling its container within those bounds. The kit's was at least 351 px wide, with no maximum.
- **The `alert` slot floats above the input**, 8 px in from either side and 8 px above its top edge, over what is above it, so the input keeps its height. The kit's rendered it inside the input's frame, which grew to hold it.
- **With references, the input is 4 px taller**: 16 px between the references and the message field, where the kit's had 12 px.
- **Size `sm` opens on a click on its field**, as on Enter; the kit's opened on no click. A click on a control ("+", Settings, the model selector, their menus' entries) does only that control's job: size `sm` stays closed, and focus does not move to the message field, where the kit's moved it there.
- **Escape on an open size `sm` input** closes it to its one-line button and focuses that button; the kit's left focus on the page.
- **Focus stays in the input after Send and Stop**: once either hides, focus goes to the message field, or to size `sm`'s one-line button as it closes. The kit's dropped it to the page.
- **Enter does not send while an input method composes** (Japanese, Chinese, Korean); the kit's sent the half-written message.
- **A `textValue` set at mount is shown**; the kit's showed the placeholder instead.
- **No generating halo while disabled**: with `isGenerating` and `disabled` both set, no halo is drawn round the input; Stop still shows.
- **Accessible structure**: the model selector is a single button, named by `locales.modelSelectorBtnLabel` ("Select AI model") then the model and reasoning shown, where the kit's also exposed a list and list item inside it; the toolbar is `role="group"`, not `toolbar`, named by `ariaProps.actionsToolbar.label` or `locales.actionsToolbarLabel`; the right-hand group's default name (`locales.rightActionsGroupLabel`) is "Send", where the kit's was "Send and character counter"; `ariaProps.textarea.describedby` now reaches the field.
- **The upload toast can be translated**: `ChatInputFileUploadLocales` adds `uploadSuccess(count)` and `uploadError(count)` (optional) for the kit's fixed "1 File Uploaded Successfully" and "1 File Upload FAILED".
