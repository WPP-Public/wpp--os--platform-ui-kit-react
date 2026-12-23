# WppInputTimePicker: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppInputTimePicker` alone.

Kit and now: `WppTimePicker` / `wpp-time-picker` → `WppInputTimePicker` / `wpp-input-time-picker`

**To do**

- Rename `WppTimePicker` → `WppInputTimePicker` (and `HTMLWppTimePickerElement` → `HTMLWppInputTimePickerElement`, `WppTimePickerCustomEvent` → `WppInputTimePickerCustomEvent`, `JSX.WppTimePicker` / `Components.WppTimePicker`, root class `.wpp-time-picker` → `.wpp-input-time-picker`).
- Prop `maxMessageLength` → `maxHelperTextLength`.
- Prop `message` → `helperText`.
- Prop `messageType` → `helperTextType`.
- `size` values: `s` → `sm`, `m` → `md`.
- Types: `TimePickerChangeEventDetails` → `InputTimePickerChangeEventDetails`, `TimePickerLocaleTypes` → `InputTimePickerLocaleTypes`.
- `Z_INDEX.TIME_PICKER` → `Z_INDEX.INPUT_TIME_PICKER`.
- Only if the app deep-imported the kit's `config` module: `TIME_PICKER_LOCALES_DEFAULTS` → `INPUT_TIME_PICKER_LOCALES_DEFAULTS`.
- Optional new `locales` key: `invalidValueMessage` (`(value: string) => string`, the error for a paste that is not a time; the default is the kit's English text).

**Differences from the kit**

- **The clear control is visible only while the field is hovered, focused or open** (`visibility: hidden` otherwise, keeping its 20 px box); the kit's showed whenever there was a time. Focusing the field shows it, so Tab still reaches it.
- **Typing and the clear control leave the app's message alone**: `helperText` / `helperTextType` stay until the app changes them. Only the component's own paste error is replaced, by the next edit (typing, a pick, a valid paste, the clear control, a new `value`) or when focus leaves, and the app's message shows again. The kit's emptied any message on every keystroke and clear.
- **A paste that is not a time shows the paste error and closes the dropdown**; the value and focus stay. This includes time-shaped text (`25:99`, `9999`), where the kit's put the text in the field, emitted `wppChange` with an empty time and fired `wppBlur`.
- **A time typed with the dropdown closed fires `wppChange` as focus leaves**, before `wppBlur` (after Escape or the clear control); leaving with nothing changed fires none, and an open dropdown still reports as it closes. The kit's reported only as its dropdown closed, so such a time never reached the app.
- **Moving between the field and its clear control fires neither `wppBlur` nor `wppFocus`**: they fire only as focus enters and leaves the component. The kit's fired `wppBlur` on Tab to the clear control and `wppFocus` again on its Enter or Space.
