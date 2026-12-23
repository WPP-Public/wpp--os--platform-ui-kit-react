# WppInputDatePicker: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppInputDatePicker` alone.

Kit and now: `WppDatepicker` / `wpp-datepicker` → `WppInputDatePicker` / `wpp-input-date-picker`

**To do**

- Rename `WppDatepicker` → `WppInputDatePicker` (and `HTMLWppDatepickerElement` → `HTMLWppInputDatePickerElement`, `WppDatepickerCustomEvent` → `WppInputDatePickerCustomEvent`, `JSX.WppDatepicker` / `Components.WppDatepicker` → `JSX.WppInputDatePicker` / `Components.WppInputDatePicker`, root class `.wpp-datepicker` → `.wpp-input-date-picker`).
- Prop `maxMessageLength` → `maxHelperTextLength`.
- Prop `message` → `helperText`.
- Prop `messageType` → `helperTextType`.
- `size` values: `s` → `sm`, `m` → `md` (default `md`).
- Types: `DatePickerClearEventDetail` → `InputDatePickerClearEventDetail`, `DatePickerEventDetail` → `InputDatePickerEventDetail`, `DatePickerView` → `InputDatePickerView`, `DatepickerLabelConfig` → `InputDatePickerLabelConfig`.
- `Z_INDEX.DATE_PICKER` → `Z_INDEX.INPUT_DATE_PICKER`.

**Differences from the kit**

- **`appendToListWrapper` does nothing**: the calendar always opens on the page's highest container (`#root`, `#app` or `body`).
- **The field is a combobox** (`aria-haspopup="dialog"`, `aria-expanded`, `aria-controls` while open, `aria-required` when `required`); a static datepicker's field stays a text box. The kit's field was a plain text box, its calendar icon carrying the popup state.
- **Tab order: field, erase cross, open calendar**; Tab past the calendar's last control closes it with focus on the field, as Escape does. Focus leaving the field and calendar closes it. The kit sent Tab from the field straight into the calendar.
- **On a static calendar, Tab from its last control moves on** to what follows on the page; the kit looped back to the field.
- **The erase cross shows while the field has focus**, the calendar closed too; erasing from the keyboard leaves focus on the field without opening the calendar, and emits `wppDateClear` once. The kit's cross hid once the calendar closed, dropped focus to the page, and emitted `wppDateClear` twice.
- **A static calendar is a date grid from its first render** (named gridcells, one Tab stop); the kit's became a grid only after a pick or a view change.
- **Shift+Page Up / Shift+Page Down move by a year**, and the new month is announced; the kit's Page keys moved by a month only.
- **Dates are read back in the calendar's language**: a format's `MMMM`, `MMM`, `EEEE` and `E` are parsed with `locales.months`, `monthsShort`, `days` and `daysShort` (English names in the app's `value`, `minDate`, `maxDate` and presets still parse). The kit parsed English only, marking dates it had written in another language invalid.
- **Accessible names**: each day column header is the full day name from `locales.days`; the grid and month title read "April, 2022" (the kit's "April,2022"). Above the days view the chevrons are named by where they go ("2021" / "2023" in the months view, "2010 - 2019" in the years view); `locales.previousMonthLabel` / `nextMonthLabel` still name them in the days view and in the view set by `view`. The kit named them "Previous month" / "Next month" in every view.
- **No navigation landmark**: the calendar's month header is presentational (its chevrons and title stay buttons); the kit's added an unnamed `navigation` landmark.
- **A single date's field is 196 px wide** (the kit's 200 px), its label, message and clear icon with it.
