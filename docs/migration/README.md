# Migrating an app from the Stencil kit to Open Next

`@wppopen/components-library-react` 5.0 is the component library for Open Next. It replaces the WPP Open Stencil kit (4.x), which Open Next does not use.

This guide helps AI coding agents, and the engineers who review their work, migrate an app from the kit to the library. It ships with the package, under `node_modules/@wppopen/components-library-react/docs/migration/`: this file, [`kit-map.json`](./kit-map.json) (every rename and removal as data) and one page per component in [`components/`](./components/). It is the single reference for how the kit maps onto the library; the library's own code and documentation do not mention the kit.

| | Kit (what the app uses now) | Open Next's library (target) |
|---|---|---|
| Packages | `@wppopen/components-library` (web components, `wpp-*` tags, types, utilities, CSS) and `@wppopen/components-library-react` (the React wrappers, `WppButton` …) | **one** package: `@wppopen/components-library-react` 5.0.0 |
| Runtime | Stencil custom elements with Shadow DOM, wrapped for React | plain React 18 components, no custom elements, no Shadow DOM |
| Kit version compared | 4.8.0, the latest 4.x release (§7) | — |

**Package name.** The target is `@wppopen/components-library-react` 5.0.0, the same name as the kit's React wrapper: the major version tells them apart: 4.x is the kit's wrapper, 5.0 and later the Open Next library.


---

## Contents

1. [How to use this guide](#1-how-to-use-this-guide)
2. [Install and imports](#2-install-and-imports)
3. [Binding changes that apply everywhere](#3-binding-changes-that-apply-everywhere)
4. [Component map](#4-component-map)
5. [Renames: props, types, constants, events, classes, CSS variables](#5-renames-props-types-constants-events-classes-css-variables)
6. [Per-component differences](#6-per-component-differences)
7. [Known gaps](#7-known-gaps)

---

## 1. How to use this guide

### Order of work

Do the mechanical steps first, with [`kit-map.json`](./kit-map.json), then the judgement steps with this file.

1. **Packages and imports** (§2; `kit-map.json` → `packages`). Remove `@wppopen/components-library`, depend on `@wppopen/components-library-react`, point every import at it, and move stylesheet imports to `@wppopen/components-library-react/lib/theme/<file>`.
2. **Component names** (§4; `components`). Rename each renamed component everywhere it appears: the JSX tag and import (`WppButton` → `WppRegularButton`), its namespaced types (`JSX.WppButton`, `Components.WppButton`), its element type (`HTMLWppButtonElement`), its event type (`WppButtonCustomEvent`), and any CSS or test selector on its root class (`.wpp-button` → `.wpp-regular-button`).
3. **Props, event props, types, type members, constants, `Z_INDEX` keys, classes, CSS variables** (§5; `props`, `events`, `types`, `typeMembers`, `constants`, `classes`, `testIds`, `cssVariables`).
4. **Prop values** (§3 *Sizes*, *Theme 2.0*; `propValues`): every `size` (and `WppTopNavSticky`'s `tabSize`, `WppChat`'s `chatInputConfig.size`) from `s` / `m` / `l` to `sm` / `md` / `lg`, and `WppTypography`'s `type` (and `WppLabel`'s `typography`, `WppListItem`'s `labelTypography.type` / `captionTypography.type`) from the Theme 1.0 names to the 2.0 ones.
5. **Removed components and API** (§4 *Removed*, §5; `removed`, and entries with `"to": null`). Removed components are not part of Open Next: they have no replacement and need none. Removed props, slots, events and members were deprecated: use the replacement §5 names, or delete the use.
6. **Theme 1.0 tokens** (§3 *Theme 2.0*). The components read Theme 2.0 tokens only, so the app needs a new theme with semantic tokens: restyle its own CSS that reads 1.0 tokens (`--wpp-grey-color-800` …) on them.
7. **Custom-element assumptions** (§3): tag selectors, attribute reads (`getAttribute('size')`), `::part()`, native `focus`/`blur` listeners on the element, `instanceof HTMLWpp…Element`, assignment to props through a ref.
8. **Per-component differences** (§6): for each component the app uses, read its page, `components/<Name>.md` (a component with no page differs only as §3–§5 say). Most entries need no code change, but an app or its tests may depend on the kit's old behaviour (focus, ids, announcements, sizes, events firing). Each page opens with a **To do** list of the changes that are required.

### Renaming safely

- Match whole identifiers (`\bWppSearch\b`), never substrings: `WppSearch` is a prefix of `WppSearchCustomEvent`, `SearchOption` is a suffix of `InputSearchOption`, and `@wppopen/components-library` is a prefix of `@wppopen/components-library-react`. Apply each rename once (renaming `SearchOption` twice gives `InputInputSearchOption`).
- Apply longer names first where one kit name contains another: `WppChatConversationMessage` before `WppChatConversation`, `WppRichtextView` / `WppRichtextHtml` / `WppRichtextMarkdown` / `WppRichtextIconLoader` / `WppRichtextCommonStyles` before `WppRichtext`, `FocusArtefact…` before `Artefact…`.
- Prop renames are per component: `message` becomes `helperText` only on the components listed in §5.1. `WppInlineMessage`, `WppToast` and `WppChatAlert` keep `message`, and so does every event detail's `message` field.
- Names that look like kit names but were **kept** are listed in §5.9; do not rename them.

### `kit-map.json`

A machine-readable form of §2, §4 and §5, for scripts. Top-level keys:

| Key | Entries |
|---|---|
| `packages` | `from` (the two kit packages), `to`, `toVersion`, `install` (what an app's `package.json` names: the repository and tag), `imports` (specifier → specifier), `stylesheets` (file names and the target prefix), `peerDependencies` |
| `components` | `{ kitReact, kitTag, react, tag, status }` for every kit component the library has; `status` is `renamed` or `same`. Also `kitElementType` / `elementType` (`HTMLWpp…Element`) and `kitCustomEvent` / `customEvent` where one exists |
| `icons` | the 514 `WppIcon*` components the kit's React package exported: names unchanged; only `size` values change |
| `removed` | `{ kitReact, kitTag, note }`: kit components the library does not have |
| `added` | components with no kit counterpart (empty: every component here began as a kit component) |
| `props` | `{ component, kitComponent, from, to, change }`; `change` is `renamed`, `removed` (`to: null`) or `added` (`from: null`) |
| `propValues` | `sizes` (`{ component, prop, from: [...], to: [...], map }`), `typography` (`{ from, to, lost }`) |
| `events` | DOM event names and their `onWpp*` props, renamed |
| `types` | exported type names, `{ from, to, kind }`; `to: null` when removed |
| `typeMembers` | members renamed inside a type (`ChatInputConfig.charactersLimit` → `characterLimit`, locale keys …) |
| `constants` | `{ from, to, exportedFromEntry, module }`: `Z_INDEX` keys and named constants |
| `classes`, `testIds` | `wpp-*` classes and `data-testid` values an app's CSS or tests may select |
| `cssVariables` | custom properties renamed or removed |
| `kept` | names that were deliberately not renamed |
| `noEffectProps` | props still accepted for compatibility that do nothing |

Check it parses: `node -e "JSON.parse(require('fs').readFileSync('docs/migration/kit-map.json','utf8'))"`.

### Verifying a migration

1. `tsc --noEmit` in the app. Most leftovers fail to compile: renamed components, props, types and constants, the old size values, Theme 1.0 typography names.
2. Search the app for every `from` name in `kit-map.json` (whole words) and for `@wppopen/components-library` specifiers; none should remain outside lock files. For example:
   ```js
   // node find-kit-names.cjs <app src dir>
   const fs = require('fs'), path = require('path')
   const map = JSON.parse(fs.readFileSync('kit-map.json', 'utf8'))
   const names = new Set([
     ...map.components.filter((c) => c.status === 'renamed').map((c) => c.kitReact),
     ...map.removed.map((c) => c.kitReact),
     ...map.types.map((t) => t.from),
     ...map.constants.map((c) => c.from.replace(/^Z_INDEX\./, '')),
     ...map.events.map((e) => e.from),
   ])
   const re = new RegExp(`\\b(${[...names].join('|')})\\b`)
   const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
     const p = path.join(d, e.name)
     if (e.isDirectory() && e.name !== 'node_modules') walk(p)
     else if (/\.(t|j)sx?$|\.s?css$/.test(e.name)) fs.readFileSync(p, 'utf8').split('\n').forEach((l, i) => re.test(l) && console.log(`${p}:${i + 1}: ${l.trim()}`))
   })
   walk(process.argv[2])
   ```
   Some hits are legitimate (a kept name such as `wppSearchChange`, or an unrelated identifier); judge each.
3. Run the app's own tests. Expect failures where tests read attributes, query by kit tag, assert the kit's accessible names or ids, or count events: §3 and §6 say what changed.
4. Look at every screen that uses a component with a **To do** in §6, and every screen with a size or typography change.

---

## 2. Install and imports

**One package instead of two.** The kit shipped components from `@wppopen/components-library-react` and types, namespaces, utilities and CSS from `@wppopen/components-library` (plus sub-paths). The library ships everything from one entry, under the kit's names except where §4 and §5 say otherwise.

**Installed by its tag, as 4.x was.** The package is not on the npm registry: each release is a tag (`v5.0.0`) of the public repository `WPP-Public/wpp--os--platform-ui-kit-react`, the one 4.x came from.

```sh
npm uninstall @wppopen/components-library
npm install "git+https://github.com/WPP-Public/wpp--os--platform-ui-kit-react.git#v5.0.0"
```

The app's `package.json` then names the tag (`"@wppopen/components-library-react": "git+https://github.com/WPP-Public/wpp--os--platform-ui-kit-react.git#v5.0.0"`); a later release is the same line with its tag. `@wppopen/components-library`, a git dependency on `WPP-Public/wpp--os--platform-ui-kit` in 4.x, goes.

| Kit import specifier | Replace with |
|---|---|
| `@wppopen/components-library-react` (components) | `@wppopen/components-library-react` |
| `@wppopen/components-library` (types, `Components` / `JSX`, utilities, `Z_INDEX`) | `@wppopen/components-library-react` |
| `@wppopen/components-library/components` | `@wppopen/components-library-react` |
| `@wppopen/components-library/dist/types/components` (the only export of the kit's `Wpp<Name>CustomEvent` and event-detail types) | `@wppopen/components-library-react` |

```tsx
// Before (kit)
import { WppButton, WppInput } from '@wppopen/components-library-react'
import type { Components, JSX } from '@wppopen/components-library'
import type { CheckboxChangeEvent, WppCheckboxCustomEvent } from '@wppopen/components-library/dist/types/components'

// After
import { WppRegularButton, WppInput } from '@wppopen/components-library-react'
import type { Components, JSX, CheckboxChangeEvent, WppCheckboxCustomEvent } from '@wppopen/components-library-react'
```

**Resolution.** No `exports` map: `main` and `module` are `lib/index.js`, `types` its declarations, so `import`, `require` and file paths under `lib/` resolve. `lib/` is ES modules that import their own CSS: an app's Jest must transform the package (`transformIgnorePatterns`) and map `\.css$` imports to an empty module (`moduleNameMapper`).

**Stylesheets** ship at `@wppopen/components-library-react/lib/theme/<file>`, under the kit's file names:

| File | What it is |
|---|---|
| `wpp-theme.css` | the theme's CSS variables: Theme 2.0, Light |
| `global.css` | base and popup styles, scoped to this package version |
| `reset.css` | the global reset |
| `typography.scss` | typography |
| `scrollbar.scss` | scrollbar styles |
| `grid.css` | the CSS grid classes (`wpp-grid-container`, `wpp-grid-item-*`) |
| `swiper.css` | Swiper (carousel) styles |
| `datepicker.css` | the date picker's calendar (AirDatepicker) |
| `ag-theme-wpp.css` | AG Grid theme |
| `ag-theme-wpp-v33.css` | AG Grid theme (v33+) |
| `wpp-theme.json` | Theme 2.0 as JSON: `light` and `dark` entries (`createTheme`) |

```tsx
import '@wppopen/components-library-react/lib/theme/wpp-theme.css' // the theme's CSS variables (Theme 2.0, Light)
import '@wppopen/components-library-react/lib/theme/global.css'    // base and popup styles, scoped to this version
```

Find the app's CSS imports from `@wppopen/components-library…` and replace each with the same file name under `@wppopen/components-library-react/lib/theme/`.

**Dependencies.** React and React DOM are peer dependencies, `^18.0.0` (React 18 only: the library uses `useId` and `useInsertionEffect`). Runtime dependencies come with the package; where one shows in the API its own API is kept: Tiptap's `Editor` (re-exported from the entry; `WppInputRichText`'s `wppInit` detail), AirDatepicker (`WppInputDatePicker`'s `getInstance()`), Maskito options (`maskOptions`, `WppInput`'s pattern options), tippy.js `Props` (`DropdownConfig`, `TooltipConfig` and the other popup configs). `@stencil/core` is not a dependency.

**No custom elements.** The library registers no custom elements and writes nothing to `window`. If the app runs the kit's loader or any custom-element registration at start-up, remove it. The kit's versioned tags (`wpp-button-v4-7-0`) do not exist; select a component by its root class (§3).

**Several versions on one page** (single-spa): CSS Module class names and `@keyframes` are salted per library version; `global.css`'s popup rules are scoped by `data-wpp-version`; the `--wpp-*` theme variables, the global reset, event names (`wppChange`), the root class `wpp-<tag>` and the global `HTMLWpp<Name>Element` types are shared. With the Stencil kit on the same page no tags collide, but the kit's unscoped `global.css` also styles this library's popups (the last stylesheet loaded wins).

---

## 3. Binding changes that apply everywhere

The React API keeps the kit React wrapper's shape (components, `onWpp*` props, refs to an element with the props and methods), but there is no custom element and no Shadow DOM underneath. These rules hold for every component.

| Kit (web component) | Open Next's library | What to change |
|---|---|---|
| Each component is a `<wpp-*>` custom element (with versioned tags) | The root is a plain `div` or `span` whose **first class is `wpp-<tag>`** (`wpp-regular-button`); native controls, links and semantic elements sit inside it | Replace tag selectors (`wpp-button`, `wpp-button-v4-7-0`, `document.querySelector('wpp-…')`) with `.wpp-<tag>` (renamed tags: §4). `HTMLElementTagNameMap` / `JSX.IntrinsicElements` entries are gone |
| Props reflected to attributes | Props are **not** mirrored to HTML attributes | `el.getAttribute('size')`, `[expanded]` selectors and `toHaveAttribute('disabled')` must read the property (`el.size`) |
| Props assignable on the element | Props are **read-only** on the element; assigning one is a type error and a runtime `TypeError` | Set props in JSX, never `ref.current.disabled = true` |
| Events `wppFoo` | Prop `onWppFoo`, given a `CustomEvent` (`event.detail` is the payload); also dispatched on the root, so `addEventListener('wppFoo', …)` and ancestors' listeners work. Event types `Wpp<Name>CustomEvent<T>` come from the entry | Same handler shape as the kit's React wrapper; only renamed events (§5.6) change. A `FocusEvent` / `MouseEvent` detail is the browser's event, not React's |
| Shadow DOM retargets focus and events to the host | Focus and event `target`s are the **inner** elements (`document.activeElement` is the inner `<button>`); `currentTarget` is the root | Tests asserting `document.activeElement === host` must look inside it; a native `focus` / `blur` listener on the root never fires: use React `onFocus` / `onBlur`, `focusin` / `focusout`, or `onWppFocus` / `onWppBlur` |
| `ref` to the custom element | `ref` to the root element, typed by the global `HTMLWpp<Name>Element` (no import): every prop as a read-only property, every ref method (async, same names), `componentOnReady()` | No runtime class exists: `instanceof HTMLWpp…Element` fails; `isWppElement(el)` recognises a root |
| Slots in Shadow DOM | A child with `slot="<name>"` goes to that slot, every other child to the default slot; the `slot` attribute stays on the child | Slotted children sit **inside** the component's markup, so child combinators (`.x > [slot="icon-start"]`) do not match; a child naming a slot the component lacks is **not rendered at all** (no effects, refs stay `null`, form fields not submitted); changing a child's `slot` remounts it; slot assignment reads the `slot` prop as written on the element in JSX (a wrapper component that sets `slot` inside itself lands in the default slot) |
| `::part()` styling | **No Shadow Parts**: `::part()` matches nothing | Style through the root class `wpp-<tag>`, a slot's wrapper class `wpp-<tag>__<slot>` (`wpp-<tag>__default` for the default slot) or the theme's `--wpp-*` tokens |
| Shadow DOM shields internals from page CSS | A page's global CSS **reaches** component internals (`button { … }`, `input { … }`, `div`/`span` rules) | Scope global element rules to the app's own elements. Tailwind Preflight and Bootstrap Reboot change nothing in a default render |
| Shadow DOM style order | Cascade layers `@layer wpp-host, wpp-slotted;` keep the same order: the page's unlayered CSS beats a parent's styling of slotted children, which beats a component's own root rules | Page CSS in a layer of its own (`@layer base`, Tailwind v4) competes by layer order |
| Per-component CSS custom properties (`--wpp-button-*`, `--wpp-spinner-padding-*` …) | **Not read**: values come from Figma and the theme's `--wpp-*` tokens | Remove them, or restyle through classes. Exceptions still read: `--wpp-list-item-width` (`WppListItem`), the grid settings (`--wpp-grid-*`, `WppGrid` and the CSS grid), the theme hook `--wpp-border-radius-fully-rounded` (fully rounded `WppRegularButton` / `WppActionButton`), and the popup settings `global.css` reads (`--wpp-dropdown-menu-*`, `--wpp-tooltip-light-*`) |
| — | **No `dangerouslySetInnerHTML`** on components | Render content as children |
| `style` | Typed as React's `CSSProperties` plus any `--*` property | Kebab-case keys and wrong-typed values no longer compile (`'background-color'` → `backgroundColor`) |
| Form-associated behaviour | Native fields inside components carry `form=""`, so a surrounding `<form>` ignores them (bar `WppInputRichText`'s hidden value input, which submits under its `name`); buttons submit or reset their form, but `name` / `value` are not sent and `formAction` and the other `form*` props do nothing; Enter in a field never clicks a button | Read values from the components' events or refs, not `FormData` |
| — | A disabled or loading control takes no click at all | — |
| Popups | Every popup is tippy.js (`DropdownConfig`, `TooltipConfig`, `ListConfigTypes` extend tippy's `Partial<Props>` and reach it as given), stacked by `Z_INDEX`; `global.css` styles only this version's popups, not an app's own tippy popups | `Z_INDEX` keys renamed: §5.5 |
| `ariaProps.labelledby` copied the named elements' text into `aria-label` | Passed on as `aria-labelledby`, so the name follows the elements' text as it changes; `ariaProps.roleDescription` sets `aria-roledescription` | Tests asserting a copied `aria-label` change |
| Hard-coded English texts | Every rendered text, accessible names included, comes from a prop: a `locales` key (default in a `*_LOCALES_DEFAULTS` constant) or `ariaProps.label` | New keys are optional; translate them when the app is localised (§6 lists them) |
| Grouped components | A group and its items (radio group, tabs, stepper, select) share state through React context; an item belongs to its nearest group at any depth, in a popup too; public events fire in a fixed order (a radio's `wppChange`, then its group's) | — |
| `data-canvas-theme` / dark theme | **No dark theme**: components draw the light theme whatever `data-canvas-theme` says; `isDarkTheme` props are kept and do nothing; `createTheme(json, 'dark')` still builds dark variables | — |
| Utilities on custom elements | `transformToVersionedTag` returns the tag as given; `getTagSelector` returns the root's class (`.wpp-step`); `isWppElement` recognises a root; `applyBodyStylesIfNeeded` counts open modals by root and `open`; `hasShadowDom` is false for every component | Code that built versioned tag selectors keeps working only through these helpers |
| — | Internal parts are not components: `wpp-internal-tooltip`, `wpp-internal-label` and the colour picker's sliders have no `Components` / `HTMLWpp…Element` types | Remove `WppInternalLabel`, which the kit's React package exported (§4 *Removed*) |
| — | React 18 only; server rendering is not tested | — |

### Sizes use Figma's names

Every size prop takes Figma's names and only them: **`sm`, `md`, `lg` in place of the kit's `s`, `m`, `l`**; `xs`, `xl`, `2xl` and the rest are unchanged, and defaults follow (`'m'` becomes `'md'`). The kit's values are not accepted: a type error, and in plain JavaScript the component draws no size. The root keeps the kit's size classes (`wpp-size-s` for `sm`, `wpp-size-m` for `md`, `wpp-size-l` for `lg`) where it had them. `kit-map.json` → `propValues.sizes`.

| Component | Prop | Kit values (default) | Values now (default) |
|---|---|---|---|
| `WppAccordion` | `size` | `s`, `m`, **`l`**, `xl`, `2xl` | `sm`, `md`, **`lg`**, `xl`, `2xl` |
| `WppArtifactCanvas` | `size` | `xs`, `s`, `m`, `l`, `xl` | **`xs`**, `sm`, `md`, `lg`, `xl` |
| `WppAvatar` | `size` | `xs`, `s`, `m`, `l`, `xl`, `2xl`, `3xl`, `4xl` | **`xs`**, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`, `4xl` |
| `WppAvatarGroup` | `size` | `xs`, `s` | **`xs`**, `sm` |
| `WppCard` | `size` | `none`, `s`, **`m`**, `l`, `xl`, `2xl` | `none`, `sm`, **`md`**, `lg`, `xl`, `2xl` |
| `WppCardExpandable` | `size` | **`s`**, `m`, `l`, `xl`, `2xl` | **`sm`**, `md`, `lg`, `xl`, `2xl` |
| `WppCardGroup` | `size` | `s`, **`m`**, `l`, `xl`, `2xl` | `sm`, **`md`**, `lg`, `xl`, `2xl` |
| `WppChat` | `chatInputConfig.size` | `s`, `m` | `sm`, `md` |
| `WppChatInput` | `size` | `s`, **`m`** | `sm`, **`md`** |
| `WppChatNode` | `size` | `s`, **`m`** | `sm`, **`md`** |
| WppIcon* (every icon) | `size` | `s`, `m` | `sm`, **`md`** |
| `WppInlineMessage` | `size` | **`s`**, `m`, `l` | **`sm`**, `md`, `lg` |
| `WppInput` | `size` | `s`, **`m`** | `sm`, **`md`** |
| `WppInputCounter` | `size` | `s`, **`m`** | `sm`, **`md`** |
| `WppInputDatePicker` | `size` | `s`, **`m`** | `sm`, **`md`** |
| `WppInputSearch` | `size` | `s`, **`m`** | `sm`, **`md`** |
| `WppInputTextArea` | `size` | `s`, **`m`** | `sm`, **`md`** |
| `WppInputTimePicker` | `size` | `s`, **`m`** | `sm`, **`md`** |
| `WppModal` | `size` | **`s`**, `m` | **`sm`**, `md` |
| `WppMoreButton` | `size` | `s`, **`m`** | `sm`, **`md`** |
| `WppRadio` | `size` | `s`, **`m`** | `sm`, **`md`** |
| `WppRegularButton` | `size` | `s`, **`m`** | `sm`, **`md`** |
| `WppSegmentedControl` | `size` | `s`, **`m`** | `sm`, **`md`** |
| `WppSegmentedControlItem` | `size` | `s`, **`m`** | `sm`, **`md`** |
| `WppSelect` | `size` | `s`, **`m`** | `sm`, **`md`** |
| `WppSelectAutocomplete` | `size` | `s`, **`m`** | `sm`, **`md`** |
| `WppSideModal` | `size` | `s`, `m`, `l` | `sm`, `md`, `lg`, `xl`, `2xl` |
| `WppSlider` | `size` | `s`, **`m`** | `sm`, **`md`** |
| `WppSpinner` | `size` | **`s`**, `m`, `l` | **`sm`**, `md`, `lg` |
| `WppTab` | `size` | `s`, **`m`** | `sm`, **`md`** |
| `WppTabs` | `size` | `s`, **`m`** | `sm`, **`md`** |
| `WppToggle` | `size` | `s`, **`m`** | `sm`, **`md`** |
| `WppTopNavSticky` | `tabSize` | **`s`**, `m` | **`sm`**, `md` |

Defaults in **bold** (none bold: the kit's default is not known). `WppPill`'s and `WppPillGroup`'s `size` is removed (§5.1).

### Theme 2.0

The components read **Theme 2.0 tokens only** (`--wpp-color-foreground-primary`, `--wpp-padding-md`, `--wpp-radius-sm` …). A Theme 1.0 theme (`--wpp-primary-color-500`, `--wpp-grey-color-800`, `--wpp-typography-m-body-*` …) no longer drives them, and the shipped `wpp-theme.css` declares no 1.0 token.

- **The app needs a new theme with semantic tokens.** A 2.0 token names a role (`--wpp-color-foreground-primary`, `--wpp-color-border-primary`), not a colour step, so a 1.0 token has no single 2.0 equivalent: restyle the app's own CSS on the semantic tokens by what each value paints, rather than by replacing names. For example:

  | Used for | 1.0 token | 2.0 token |
  |---|---|---|
  | Main text | `--wpp-grey-color-1000` | `--wpp-color-foreground-primary` |
  | Field border | `--wpp-grey-color-500` | `--wpp-color-border-primary` |
  | Primary button fill | `--wpp-brand-color` | `--wpp-color-background-brand` |
  | Hover fill | `--wpp-grey-color-200` | `--wpp-color-background-state-neutral-hover` |

- **Theme files and utilities.** `wpp-theme.css` is the 2.0 Light theme; `wpp-theme.json` holds the 2.0 `light` and `dark` entries. `createTheme(json, variant?: 'light' | 'dark')` flattens a 2.0 entry into `--wpp-*` pairs, as the kit's `createTheme` did for its `wppLight` / `wppDark` entries; `resolveTheme(json, variant?)` resolves token references.
- **Theme types.** `Theme`, `ThemeContent` (`light` / `dark`), `ThemeStyles` and `ThemeColorToken` now describe the 2.0 structure under the kit's names. The 1.0-only types are listed in §5.10.
- **Typography.** `WppTypography`'s `type` takes the 2.0 style names only and defaults to `body-md-base` (the kit's default was `m-body`). The 1.0 names are not accepted, and `TypographyType` is now an alias of `TypographyStyle`. `WppLabel`'s `typography` (`LabelTypographyType`: `body-sm-strong` | `body-sm-base`, was `s-strong` | `s-body`) and `WppListItem`'s `labelTypography.type` / `captionTypography.type` (`TypographyStyle`) follow. The map below gives the 2.0 style that replaces each 1.0 type; the **Lost** column is what the 1.0 type added to its style, which the 2.0 name does not draw: add it in the app's CSS if the look matters.

  | 1.0 `type` | 2.0 `type` | Lost |
  |---|---|---|
  | `5xl-display` | `display-5xl-base` | — |
  | `5xl-display-light` | `display-5xl-base` | font-weight 400 |
  | `5xl-display-strong` | `display-5xl-base` | font-weight 700 |
  | `5xl-display-emphasis` | `display-5xl-base` | italic |
  | `4xl-display` | `display-4xl-base` | — |
  | `4xl-display-light` | `display-4xl-base` | font-weight 400 |
  | `4xl-display-strong` | `display-4xl-base` | font-weight 700 |
  | `4xl-display-emphasis` | `display-4xl-base` | italic |
  | `3xl-heading` | `heading-3xl-base` | — |
  | `3xl-heading-light` | `heading-3xl-base` | — |
  | `3xl-heading-strong` | `heading-3xl-base` | — |
  | `3xl-heading-emphasis` | `heading-3xl-base` | italic |
  | `2xl-heading` | `heading-2xl-base` | — |
  | `2xl-heading-light` | `heading-2xl-base` | — |
  | `2xl-heading-strong` | `heading-2xl-base` | — |
  | `2xl-heading-emphasis` | `heading-2xl-base` | italic |
  | `xl-heading` | `heading-xl-base` | — |
  | `xl-heading-light` | `heading-xl-base` | — |
  | `xl-heading-strong` | `heading-xl-base` | — |
  | `xl-heading-emphasis` | `heading-xl-base` | italic |
  | `l-strong` | `body-lg-strong` | — |
  | `l-midi` | `body-lg-accent` | — |
  | `l-body` | `body-lg-base` | — |
  | `l-light` | `body-lg-base` | font-weight 300 (light) |
  | `l-emphasis` | `body-lg-base` | italic |
  | `m-strong` | `body-md-strong` | — |
  | `m-midi` | `body-md-accent` | — |
  | `m-body` | `body-md-base` | — |
  | `m-light` | `body-md-base` | font-weight 300 (light) |
  | `m-emphasis` | `body-md-base` | italic |
  | `s-strong` | `body-sm-strong` | — |
  | `s-midi` | `body-sm-accent` | — |
  | `s-body` | `body-sm-base` | — |
  | `s-light` | `body-sm-base` | font-weight 300 (light) |
  | `s-emphasis` | `body-sm-base` | italic |
  | `xs-strong` | `body-xs-strong` | — |
  | `xs-midi` | `body-xs-accent` | — |
  | `xs-body` | `body-xs-base` | — |
  | `xs-light` | `body-xs-base` | font-weight 300 (light) |
  | `xs-emphasis` | `body-xs-base` | italic |
  | `2xs-strong` | `body-2xs-base` | — |

- **`WppColorPicker`'s theme palettes.** `themeColors` takes a Theme 2.0 `Theme`, and the palettes are Foreground, Background, Border, Dataviz categorical and Dataviz sequential (the kit's were Brand Primary, Grey, Categorical, Sequential and System); a swatch's accessible name now starts with its token name.
- **Theme hooks.** A few variables are in no theme file and are set by the app: `--wpp-border-radius-fully-rounded` (e.g. `var(--wpp-radius-full)`) makes `WppRegularButton` and `WppActionButton` fully rounded.

---

## 4. Component map

Every Open Next component began as a kit component; none was added. 103 components (27 renamed, 76 with the kit's name), plus the 514 icons (`WppIcon*`, names unchanged) and the 12 empty-state images (`WppEmpty*`, in the table). 12 kit components were removed.

The kit's tag is its React name in kebab case; Open Next's is the `wpp-<tag>` root class. A renamed component's element type, event type, namespaced types and root class follow its name: `WppButton` → `WppRegularButton`, `HTMLWppButtonElement` → `HTMLWppRegularButtonElement`, `WppButtonCustomEvent` → `WppRegularButtonCustomEvent`, `JSX.WppButton` / `Components.WppButton` → `JSX.WppRegularButton` / `Components.WppRegularButton`, `.wpp-button` → `.wpp-regular-button`.

| Kit React | Kit tag | Open Next | Open Next tag (root class) | Status |
|---|---|---|---|---|
| `WppAccordion` | `wpp-accordion` | [`WppAccordion`](./components/WppAccordion.md) | `wpp-accordion` | same |
| `WppActionButton` | `wpp-action-button` | [`WppActionButton`](./components/WppActionButton.md) | `wpp-action-button` | same |
| `WppArtefact` | `wpp-artefact` | [`WppArtifactCanvas`](./components/WppArtifactCanvas.md) | `wpp-artifact-canvas` | **renamed** |
| `WppAudioPlayer` | `wpp-audio-player` | [`WppAudioPlayer`](./components/WppAudioPlayer.md) | `wpp-audio-player` | same |
| `WppAutocomplete` | `wpp-autocomplete` | [`WppSelectAutocomplete`](./components/WppSelectAutocomplete.md) | `wpp-select-autocomplete` | **renamed** |
| `WppAvatar` | `wpp-avatar` | [`WppAvatar`](./components/WppAvatar.md) | `wpp-avatar` | same |
| `WppAvatarGroup` | `wpp-avatar-group` | [`WppAvatarGroup`](./components/WppAvatarGroup.md) | `wpp-avatar-group` | same |
| `WppBackToTopButton` | `wpp-back-to-top-button` | [`WppBackToTopButton`](./components/WppBackToTopButton.md) | `wpp-back-to-top-button` | same |
| `WppBanner` | `wpp-banner` | [`WppBanner`](./components/WppBanner.md) | `wpp-banner` | same |
| `WppBasicNode` | `wpp-basic-node` | [`WppBasicNode`](./components/WppBasicNode.md) | `wpp-basic-node` | same |
| `WppBreadcrumb` | `wpp-breadcrumb` | [`WppBreadcrumbs`](./components/WppBreadcrumbs.md) | `wpp-breadcrumbs` | **renamed** |
| `WppButton` | `wpp-button` | [`WppRegularButton`](./components/WppRegularButton.md) | `wpp-regular-button` | **renamed** |
| `WppCard` | `wpp-card` | [`WppCard`](./components/WppCard.md) | `wpp-card` | same |
| `WppCardGroup` | `wpp-card-group` | [`WppCardGroup`](./components/WppCardGroup.md) | `wpp-card-group` | same |
| `WppChatAlert` | `wpp-chat-alert` | [`WppChatAlert`](./components/WppChatAlert.md) | `wpp-chat-alert` | same |
| `WppChatConversation` | `wpp-chat-conversation` | [`WppChat`](./components/WppChat.md) | `wpp-chat` | **renamed** |
| `WppChatConversationMessage` | `wpp-chat-conversation-message` | [`WppChatMessage`](./components/WppChatMessage.md) | `wpp-chat-message` | **renamed** |
| `WppChatInput` | `wpp-chat-input` | [`WppChatInput`](./components/WppChatInput.md) | `wpp-chat-input` | same |
| `WppChatNode` | `wpp-chat-node` | [`WppChatNode`](./components/WppChatNode.md) | `wpp-chat-node` | same |
| `WppChatReference` | `wpp-chat-reference` | [`WppChatQuote`](./components/WppChatQuote.md) | `wpp-chat-quote` | **renamed** |
| `WppChatThinking` | `wpp-chat-thinking` | [`WppChatStatus`](./components/WppChatStatus.md) | `wpp-chat-status` | **renamed** |
| `WppCheckbox` | `wpp-checkbox` | [`WppCheckbox`](./components/WppCheckbox.md) | `wpp-checkbox` | same |
| `WppCheckboxGroup` | `wpp-checkbox-group` | [`WppCheckboxGroup`](./components/WppCheckboxGroup.md) | `wpp-checkbox-group` | same |
| `WppColorPicker` | `wpp-color-picker` | [`WppColorPicker`](./components/WppColorPicker.md) | `wpp-color-picker` | same |
| `WppCounter` | `wpp-counter` | [`WppInputCounter`](./components/WppInputCounter.md) | `wpp-input-counter` | **renamed** |
| `WppDatepicker` | `wpp-datepicker` | [`WppInputDatePicker`](./components/WppInputDatePicker.md) | `wpp-input-date-picker` | **renamed** |
| `WppDivider` | `wpp-divider` | [`WppDivider`](./components/WppDivider.md) | `wpp-divider` | same |
| `WppEmpty404` | `wpp-empty-404` | `WppEmpty404` | `wpp-empty-404` | same |
| `WppEmptyCards` | `wpp-empty-cards` | `WppEmptyCards` | `wpp-empty-cards` | same |
| `WppEmptyContent` | `wpp-empty-content` | `WppEmptyContent` | `wpp-empty-content` | same |
| `WppEmptyDataviz` | `wpp-empty-dataviz` | `WppEmptyDataviz` | `wpp-empty-dataviz` | same |
| `WppEmptyDowntime` | `wpp-empty-downtime` | `WppEmptyDowntime` | `wpp-empty-downtime` | same |
| `WppEmptyError` | `wpp-empty-error` | `WppEmptyError` | `wpp-empty-error` | same |
| `WppEmptyFolder` | `wpp-empty-folder` | `WppEmptyFolder` | `wpp-empty-folder` | same |
| `WppEmptyNoAccess` | `wpp-empty-no-access` | `WppEmptyNoAccess` | `wpp-empty-no-access` | same |
| `WppEmptyNoConnection` | `wpp-empty-no-connection` | `WppEmptyNoConnection` | `wpp-empty-no-connection` | same |
| `WppEmptyNothingFound` | `wpp-empty-nothing-found` | `WppEmptyNothingFound` | `wpp-empty-nothing-found` | same |
| `WppEmptyNotifications` | `wpp-empty-notifications` | `WppEmptyNotifications` | `wpp-empty-notifications` | same |
| `WppEmptyTable` | `wpp-empty-table` | `WppEmptyTable` | `wpp-empty-table` | same |
| `WppExpandableCard` | `wpp-expandable-card` | [`WppCardExpandable`](./components/WppCardExpandable.md) | `wpp-card-expandable` | **renamed** |
| `WppFileUpload` | `wpp-file-upload` | [`WppFileUpload`](./components/WppFileUpload.md) | `wpp-file-upload` | same |
| `WppFileUploadItem` | `wpp-file-upload-item` | [`WppFileUploadItem`](./components/WppFileUploadItem.md) | `wpp-file-upload-item` | same |
| `WppFilterButton` | `wpp-filter-button` | `WppFilterButton` | `wpp-filter-button` | same |
| `WppFloatingButton` | `wpp-floating-button` | [`WppFloatingActionButton`](./components/WppFloatingActionButton.md) | `wpp-floating-action-button` | **renamed** |
| `WppFloatingToolbar` | `wpp-floating-toolbar` | [`WppFloatingToolbar`](./components/WppFloatingToolbar.md) | `wpp-floating-toolbar` | same |
| `WppFocusArtefact` | `wpp-focus-artefact` | [`WppArtifactFocus`](./components/WppArtifactFocus.md) | `wpp-artifact-focus` | **renamed** |
| `WppFullScreenModal` | `wpp-full-screen-modal` | [`WppFullScreenModal`](./components/WppFullScreenModal.md) | `wpp-full-screen-modal` | same |
| `WppGrid` | `wpp-grid` | [`WppGrid`](./components/WppGrid.md) | `wpp-grid` | same |
| `WppHandle` | `wpp-handle` | [`WppHandle`](./components/WppHandle.md) | `wpp-handle` | same |
| `WppInlineEdit` | `wpp-inline-edit` | [`WppInlineEdit`](./components/WppInlineEdit.md) | `wpp-inline-edit` | same |
| `WppInlineMessage` | `wpp-inline-message` | [`WppInlineMessage`](./components/WppInlineMessage.md) | `wpp-inline-message` | same |
| `WppInput` | `wpp-input` | [`WppInput`](./components/WppInput.md) | `wpp-input` | same |
| `WppLabel` | `wpp-label` | [`WppLabel`](./components/WppLabel.md) | `wpp-label` | same |
| `WppLegend` | `wpp-legend` | [`WppDataVizLegend`](./components/WppDataVizLegend.md) | `wpp-data-viz-legend` | **renamed** |
| `WppListItem` | `wpp-list-item` | [`WppListItem`](./components/WppListItem.md) | `wpp-list-item` | same |
| `WppLoadMore` | `wpp-load-more` | [`WppLoadMore`](./components/WppLoadMore.md) | `wpp-load-more` | same |
| `WppMediaViewer` | `wpp-media-viewer` | [`WppMediaViewer`](./components/WppMediaViewer.md) | `wpp-media-viewer` | same |
| `WppMenuContext` | `wpp-menu-context` | [`WppDropdownMenu`](./components/WppDropdownMenu.md) | `wpp-dropdown-menu` | **renamed** |
| `WppMenuGroup` | `wpp-menu-group` | `WppMenuGroup` | `wpp-menu-group` | same |
| `WppModal` | `wpp-modal` | [`WppModal`](./components/WppModal.md) | `wpp-modal` | same |
| `WppMoreButton` | `wpp-more-button` | [`WppMoreButton`](./components/WppMoreButton.md) | `wpp-more-button` | same |
| `WppOverlay` | `wpp-overlay` | [`WppBackdrop`](./components/WppBackdrop.md) | `wpp-backdrop` | **renamed** |
| `WppPagination` | `wpp-pagination` | [`WppPagination`](./components/WppPagination.md) | `wpp-pagination` | same |
| `WppPaginationItem` | `wpp-pagination-item` | [`WppPaginationItem`](./components/WppPaginationItem.md) | `wpp-pagination-item` | same |
| `WppPaginationSelect` | `wpp-pagination-select` | `WppPaginationSelect` | `wpp-pagination-select` | same |
| `WppPill` | `wpp-pill` | [`WppPill`](./components/WppPill.md) | `wpp-pill` | same |
| `WppPillGroup` | `wpp-pill-group` | [`WppPillGroup`](./components/WppPillGroup.md) | `wpp-pill-group` | same |
| `WppPopover` | `wpp-popover` | [`WppPopover`](./components/WppPopover.md) | `wpp-popover` | same |
| `WppProgressIndicator` | `wpp-progress-indicator` | [`WppProgressIndicator`](./components/WppProgressIndicator.md) | `wpp-progress-indicator` | same |
| `WppRadio` | `wpp-radio` | [`WppRadio`](./components/WppRadio.md) | `wpp-radio` | same |
| `WppRadioGroup` | `wpp-radio-group` | [`WppRadioGroup`](./components/WppRadioGroup.md) | `wpp-radio-group` | same |
| `WppRichtext` | `wpp-richtext` | [`WppInputRichText`](./components/WppInputRichText.md) | `wpp-input-rich-text` | **renamed** |
| `WppRichtextCommonStyles` | `wpp-richtext-common-styles` | [`WppInputRichTextCommonStyles`](./components/WppInputRichTextCommonStyles.md) | `wpp-input-rich-text-common-styles` | **renamed** |
| `WppRichtextHtml` | `wpp-richtext-html` | [`WppInputRichTextHtml`](./components/WppInputRichTextHtml.md) | `wpp-input-rich-text-html` | **renamed** |
| `WppRichtextIconLoader` | `wpp-richtext-icon-loader` | [`WppInputRichTextIconLoader`](./components/WppInputRichTextIconLoader.md) | `wpp-input-rich-text-icon-loader` | **renamed** |
| `WppRichtextMarkdown` | `wpp-richtext-markdown` | [`WppInputRichTextMarkdown`](./components/WppInputRichTextMarkdown.md) | `wpp-input-rich-text-markdown` | **renamed** |
| `WppRichtextView` | `wpp-richtext-view` | [`WppInputRichTextView`](./components/WppInputRichTextView.md) | `wpp-input-rich-text-view` | **renamed** |
| `WppSearch` | `wpp-search` | [`WppInputSearch`](./components/WppInputSearch.md) | `wpp-input-search` | **renamed** |
| `WppSegmentedControl` | `wpp-segmented-control` | [`WppSegmentedControl`](./components/WppSegmentedControl.md) | `wpp-segmented-control` | same |
| `WppSegmentedControlItem` | `wpp-segmented-control-item` | [`WppSegmentedControlItem`](./components/WppSegmentedControlItem.md) | `wpp-segmented-control-item` | same |
| `WppSelect` | `wpp-select` | [`WppSelect`](./components/WppSelect.md) | `wpp-select` | same |
| `WppSideModal` | `wpp-side-modal` | [`WppSideModal`](./components/WppSideModal.md) | `wpp-side-modal` | same |
| `WppSidePanel` | `wpp-side-panel` | [`WppCanvasModal`](./components/WppCanvasModal.md) | `wpp-canvas-modal` | **renamed** |
| `WppSkeleton` | `wpp-skeleton` | [`WppSkeleton`](./components/WppSkeleton.md) | `wpp-skeleton` | same |
| `WppSlider` | `wpp-slider` | [`WppSlider`](./components/WppSlider.md) | `wpp-slider` | same |
| `WppSortButton` | `wpp-sort-button` | `WppSortButton` | `wpp-sort-button` | same |
| `WppSpinner` | `wpp-spinner` | [`WppSpinner`](./components/WppSpinner.md) | `wpp-spinner` | same |
| `WppStep` | `wpp-step` | [`WppStep`](./components/WppStep.md) | `wpp-step` | same |
| `WppStepper` | `wpp-stepper` | [`WppStepper`](./components/WppStepper.md) | `wpp-stepper` | same |
| `WppStickyBar` | `wpp-sticky-bar` | [`WppTopNavSticky`](./components/WppTopNavSticky.md) | `wpp-top-nav-sticky` | **renamed** |
| `WppTab` | `wpp-tab` | [`WppTab`](./components/WppTab.md) | `wpp-tab` | same |
| `WppTabs` | `wpp-tabs` | [`WppTabs`](./components/WppTabs.md) | `wpp-tabs` | same |
| `WppTag` | `wpp-tag` | [`WppTag`](./components/WppTag.md) | `wpp-tag` | same |
| `WppTextareaInput` | `wpp-textarea-input` | [`WppInputTextArea`](./components/WppInputTextArea.md) | `wpp-input-text-area` | **renamed** |
| `WppTimePicker` | `wpp-time-picker` | [`WppInputTimePicker`](./components/WppInputTimePicker.md) | `wpp-input-time-picker` | **renamed** |
| `WppToast` | `wpp-toast` | [`WppToast`](./components/WppToast.md) | `wpp-toast` | same |
| `WppToastContainer` | `wpp-toast-container` | [`WppToastContainer`](./components/WppToastContainer.md) | `wpp-toast-container` | same |
| `WppToggle` | `wpp-toggle` | [`WppToggle`](./components/WppToggle.md) | `wpp-toggle` | same |
| `WppTooltip` | `wpp-tooltip` | [`WppTooltip`](./components/WppTooltip.md) | `wpp-tooltip` | same |
| `WppTree` | `wpp-tree` | [`WppTree`](./components/WppTree.md) | `wpp-tree` | same |
| `WppTreeItem` | `wpp-tree-item` | [`WppTreeItem`](./components/WppTreeItem.md) | `wpp-tree-item` | same |
| `WppTypography` | `wpp-typography` | [`WppTypography`](./components/WppTypography.md) | `wpp-typography` | same |
| `WppVideoPlayer` | `wpp-video-player` | [`WppVideoPlayer`](./components/WppVideoPlayer.md) | `wpp-video-player` | same |

### Removed

These kit components are not part of Open Next: they have **no replacement** and need none. Remove each use; their types (§5.10) and `Z_INDEX` keys (§5.5) went with them.

| Kit React | Kit tag | Note |
|---|---|---|
| `WppInternalLabel` | `wpp-internal-label` | The kit label's internal part, which its React package also exported; `WppLabel` draws the label |
| `WppLegacyAutocomplete` | `wpp-legacy-autocomplete` | The legacy autocomplete |
| `WppLegacyAvatar` | `wpp-legacy-avatar` | The legacy avatar |
| `WppLegacyCounter` | `wpp-legacy-counter` | The legacy counter |
| `WppLegacyStickyBar` | `wpp-legacy-sticky-bar` | The legacy sticky bar |
| `WppLegacyTopbar` | `wpp-legacy-topbar` | The legacy top bar |
| `WppLegacyTopbarItem` | `wpp-legacy-topbar-item` | Its item |
| `WppNavSidebar` | `wpp-nav-sidebar` | The app sidebar; `Z_INDEX.NAV_SIDEBAR` went with it |
| `WppNavSidebarItem` | `wpp-nav-sidebar-item` | Its item |
| `WppNavigationItem` | `wpp-navigation-item` | Used only by the top bar |
| `WppTopbar` | `wpp-topbar` | The app top bar; `Z_INDEX.TOPBAR`, `Z_INDEX.TOPBAR_MENU` and `--wpp-topbar-menu-list-max-height` went with it |
| `WppTopbarItem` | `wpp-topbar-item` | Its item |

### Icons and images

- **Icons** (`WppIcon*`, 514 components, those the kit's React package exported): names and tags unchanged. Every icon's `size` is `sm` (16 px) or `md` (20 px, the default), type `WppIconSize`: the kit's `s` and `m` are not accepted.
- **Empty-state images** (`WppEmpty404` … `WppEmptyTable`, 12 components): names, tags and `width` / `height` API unchanged. There is no `WppImage`.
- **CSS-only entries**: `wpp-grid-css` (classes `wpp-grid-container`, `wpp-grid-item-all-<n>` and the breakpoint variants, in `grid.css`, reading the `--wpp-grid-*` settings) and `wpp-spacing` (`wpp-spacing-<n>-<side>` classes in `global.css`) are classes, not components, as in the kit.

---

## 5. Renames: props, types, constants, events, classes, CSS variables

Every name an app may use that changed or went. Prop values (sizes, typography) are in §3.

### 5.1 Props

`change`: **renamed** (rename it), **removed** (delete it; see the component's §6 section), **added** (optional; nothing to do). `ChatInputConfig` (`WppChat`'s `chatInputConfig`) carries the same renames and removals as `WppChatInput`: §5.4.

| Component (kit name) | Kit prop | Prop now | Change |
|---|---|---|---|
| `WppArtifactCanvas` (`WppArtefact`) | `artefactTitle` | `artifactTitle` | renamed |
| `WppArtifactFocus` (`WppFocusArtefact`) | `artefactTitle` | `artifactTitle` | renamed |
| `WppAvatar` | — | `locales` | added |
| `WppAvatarGroup` | — | `locales` | added |
| `WppBanner` | — | `locales` | added |
| `WppChat` (`WppChatConversation`) | `assistantAvatarConfig` | — | removed: was deprecated; no replacement (no avatar is drawn) |
| `WppChat` (`WppChatConversation`) | `userAvatarConfig` | — | removed: was deprecated; no replacement (no avatar is drawn) |
| `WppChatInput` | — | `onWppActionClick` | added |
| `WppChatInput` | `charactersLimit` | — | removed: was deprecated; no replacement |
| `WppChatInput` | `models` | `modelOptions` | renamed |
| `WppChatInput` | `selectedModel` | `model` | renamed |
| `WppChatInput` | `enableAttach` | — | removed: was deprecated; the upload entry is always in the `+` menu |
| `WppChatInput` | `placeholder` | — | removed: was deprecated; use `locales.placeholder` |
| `WppChatInput` | `textareaAriaLabel` | — | removed: was deprecated; use `ariaProps.textarea.label` |
| `WppChatInput` | `textareaId` | — | removed: was deprecated; use `htmlAttributes.textarea.id` |
| `WppChatInput` | `textareaName` | — | removed: was deprecated; use `htmlAttributes.textarea.name` |
| `WppChatInput` | `withSelect` | — | removed: was deprecated; the model selector is built from `modelOptions` |
| `WppChatMessage` (`WppChatConversationMessage`) | `menuContextListItems` | — | removed: was deprecated (the footer has no overflow menu); use `actionButtonsConfig` |
| `WppChatMessage` (`WppChatConversationMessage`) | `assistantAvatarConfig` | — | removed: was deprecated; no replacement (no avatar is drawn) |
| `WppChatMessage` (`WppChatConversationMessage`) | `sourcesActionConfig` | — | removed: was deprecated; use `tokenCount` |
| `WppChatMessage` (`WppChatConversationMessage`) | `userAvatarConfig` | — | removed: was deprecated; no replacement (no avatar is drawn) |
| `WppChatNode` | — | `errorMessage` | added |
| `WppChatNode` | — | `onWppDismissError` | added |
| `WppChatNode` | `selectedModelId` | — | removed: was deprecated; use `model` |
| `WppChatNode` | `models` | `modelOptions` | renamed |
| `WppChatNode` | `selectedModel` | `model` | renamed |
| `WppChatNode` | `titleIcon` | — | removed: was deprecated; no replacement (the header always shows the Service icon) |
| `WppCheckbox` | `maxMessageLength` | `maxHelperTextLength` | renamed |
| `WppCheckbox` | `message` | `helperText` | renamed |
| `WppCheckbox` | `messageType` | `helperTextType` | renamed |
| `WppCheckboxGroup` | `maxMessageLength` | `maxHelperTextLength` | renamed |
| `WppCheckboxGroup` | `message` | `helperText` | renamed |
| `WppCheckboxGroup` | `messageType` | `helperTextType` | renamed |
| `WppFileUpload` | `maxMessageLength` | `maxHelperTextLength` | renamed |
| `WppFileUpload` | `message` | `helperText` | renamed |
| `WppFileUpload` | `messageType` | `helperTextType` | renamed |
| `WppHandle` | — | `connected` | added: draws the handle connected |
| `WppHandle` | `color` | — | removed: no replacement |
| `WppHandle` | `isLoading` | — | removed: no replacement |
| `WppHandle` | `isSelected` | — | removed: no replacement |
| `WppInput` | `maxMessageLength` | `maxHelperTextLength` | renamed |
| `WppInput` | `message` | `helperText` | renamed |
| `WppInput` | `messageType` | `helperTextType` | renamed |
| `WppInput` | `onWppChangeExtra` | — | removed: was deprecated; use `onWppChange` (§5.6) |
| `WppInputCounter` (`WppCounter`) | `maxMessageLength` | `maxHelperTextLength` | renamed |
| `WppInputCounter` (`WppCounter`) | `message` | `helperText` | renamed |
| `WppInputCounter` (`WppCounter`) | `messageType` | `helperTextType` | renamed |
| `WppInputCounter` (`WppCounter`) | `withButtons` | — | removed: was deprecated; the buttons always show (use `WppInput` for a field without them) |
| `WppInputDatePicker` (`WppDatepicker`) | `maxMessageLength` | `maxHelperTextLength` | renamed |
| `WppInputDatePicker` (`WppDatepicker`) | `message` | `helperText` | renamed |
| `WppInputDatePicker` (`WppDatepicker`) | `messageType` | `helperTextType` | renamed |
| `WppInputRichText` (`WppRichtext`) | `charactersLimit` | `characterLimit` | renamed |
| `WppInputRichText` (`WppRichtext`) | `maxMessageLength` | `maxHelperTextLength` | renamed |
| `WppInputRichText` (`WppRichtext`) | `message` | `helperText` | renamed |
| `WppInputRichText` (`WppRichtext`) | `messageType` | `helperTextType` | renamed |
| `WppInputRichText` (`WppRichtext`) | `preserveWhitespace` | — | removed: was deprecated; markdown always keeps whitespace |
| `WppInputRichTextView` (`WppRichtextView`) | `preserveWhitespace` | — | removed: was deprecated; markdown always keeps whitespace |
| `WppInputSearch` (`WppSearch`) | `maxMessageLength` | `maxHelperTextLength` | renamed |
| `WppInputSearch` (`WppSearch`) | `message` | `helperText` | renamed |
| `WppInputSearch` (`WppSearch`) | `messageType` | `helperTextType` | renamed |
| `WppInputTextArea` (`WppTextareaInput`) | `charactersLimit` | `characterLimit` | renamed |
| `WppInputTextArea` (`WppTextareaInput`) | `maxMessageLength` | `maxHelperTextLength` | renamed |
| `WppInputTextArea` (`WppTextareaInput`) | `message` | `helperText` | renamed |
| `WppInputTextArea` (`WppTextareaInput`) | `messageType` | `helperTextType` | renamed |
| `WppInputTimePicker` (`WppTimePicker`) | `maxMessageLength` | `maxHelperTextLength` | renamed |
| `WppInputTimePicker` (`WppTimePicker`) | `message` | `helperText` | renamed |
| `WppInputTimePicker` (`WppTimePicker`) | `messageType` | `helperTextType` | renamed |
| `WppPill` | `maxLength` | — | removed: was deprecated; the label is cut by its width only |
| `WppProgressIndicator` | `label` | — | removed: was deprecated; name the bar with `ariaProps.label` |
| `WppRadioGroup` | `maxMessageLength` | `maxHelperTextLength` | renamed |
| `WppRadioGroup` | `message` | `helperText` | renamed |
| `WppRadioGroup` | `messageType` | `helperTextType` | renamed |
| `WppSelect` | `maxMessageLength` | `maxHelperTextLength` | renamed |
| `WppSelect` | `message` | `helperText` | renamed |
| `WppSelect` | `messageInTooltip` | `helperTextInTooltip` | renamed |
| `WppSelect` | `messageType` | `helperTextType` | renamed |
| `WppSelectAutocomplete` (`WppAutocomplete`) | `maxMessageLength` | `maxHelperTextLength` | renamed |
| `WppSelectAutocomplete` (`WppAutocomplete`) | `message` | `helperText` | renamed |
| `WppSelectAutocomplete` (`WppAutocomplete`) | `messageType` | `helperTextType` | renamed |
| `WppStep` | — | `locales` | added |
| `WppTag` | `maxLabelLength` | — | removed: was deprecated; the label is cut by its width only (no 30-character cut) |
| `WppToast` | — | `locales` | added |
| `WppToastContainer` | — | `locales` | added |

### 5.2 Prop values

Sizes: §3 *[Sizes use Figma's names](#sizes-use-figmas-names)*. Typography: §3 *[Theme 2.0](#theme-20)*.

### 5.3 Types

Exported from the package entry. Each renamed component's `Wpp<Name>CustomEvent` is in this table too.

| Kit name | Name now | Kind |
|---|---|---|
| `ArtefactAction` | `ArtifactCanvasAction` | interface |
| `ArtefactAriaProps` | `ArtifactCanvasAriaProps` | type |
| `ArtefactLocales` | `ArtifactCanvasLocales` | interface |
| `ArtefactSize` | `ArtifactCanvasSize` | type |
| `AutocompleteChangeEventDetail` | `SelectAutocompleteChangeEventDetail` | type |
| `AutocompleteChangeReason` | `SelectAutocompleteChangeReason` | type |
| `AutocompleteLocales` | `SelectAutocompleteLocales` | interface |
| `AutocompleteOption` | `SelectAutocompleteOption` | type |
| `AutocompleteTypes` | `SelectAutocompleteTypes` | type |
| `BreadcrumbItemEventDetails` | `BreadcrumbsItemEventDetails` | interface |
| `BreadcrumbItemState` | `BreadcrumbsItemState` | interface |
| `BreadcrumbLocaleInterface` | `BreadcrumbsLocaleInterface` | interface |
| `ChatConversationMessageAction` | `ChatMessageAction` | interface |
| `ChatConversationMessageActionClickDetail` | `ChatMessageActionClickDetail` | interface |
| `ChatConversationMessageLocales` | `ChatMessageLocales` | interface |
| `ChatReferenceLines` | `ChatQuoteLines` | type |
| `ChatReferenceLocales` | `ChatQuoteLocales` | interface |
| `ChatReferenceType` | `ChatQuoteType` | type |
| `CounterChangeEventDetail` | `InputCounterChangeEventDetail` | interface |
| `CounterFormat` | `InputCounterFormat` | interface |
| `CounterLabelConfig` | `InputCounterLabelConfig` | type |
| `CounterLocales` | `InputCounterLocales` | interface |
| `DatePickerClearEventDetail` | `InputDatePickerClearEventDetail` | interface |
| `DatePickerEventDetail` | `InputDatePickerEventDetail` | interface |
| `DatepickerLabelConfig` | `InputDatePickerLabelConfig` | type |
| `DatePickerView` | `InputDatePickerView` | type |
| `ExpandableCardSectionChangeEventDetail` | `CardExpandableSectionChangeEventDetail` | interface |
| `FloatingButtonLocaleInterface` | `FloatingActionButtonLocaleInterface` | interface |
| `FocusArtefactAction` | `ArtifactFocusAction` | interface |
| `FocusArtefactActionClickDetail` | `ArtifactFocusActionClickDetail` | type |
| `FocusArtefactAriaProps` | `ArtifactFocusAriaProps` | type |
| `FocusArtefactLocales` | `ArtifactFocusLocales` | interface |
| `FocusArtefactMenuAction` | `ArtifactFocusMenuAction` | interface |
| `FocusArtefactResizeDetail` | `ArtifactFocusResizeDetail` | interface |
| `FocusArtefactVersion` | `ArtifactFocusVersion` | interface |
| `FocusArtefactWidth` | `ArtifactFocusWidth` | type |
| `RICHTEXT_UPLOAD_REQUEST_EVENT` | `INPUT_RICH_TEXT_UPLOAD_REQUEST_EVENT` | const |
| `RichtextChangeEventDetail` | `TiptapChangeEventDetail` | interface |
| `RichtextLocales` | `InputRichTextLocales` | type |
| `RichtextSelectionChangeEventDetail` | `TiptapSelectionChangeEventDetail` | interface |
| `RichtextUploadCallbackItem` | `InputRichTextUploadCallbackItem` | type |
| `RichtextUploadRequestEventDetail` | `TiptapUploadRequestEventDetail` | interface |
| `RichtextUploadTypes` | `InputRichTextUploadTypes` | type |
| `richtextUploadTypes` | `inputRichTextUploadTypes` | const |
| `RichtextValue` | `InputRichTextValue` | type |
| `SearchChangeEventDetail` | `InputSearchChangeEventDetail` | type |
| `SearchChangeReason` | `InputSearchChangeReason` | type |
| `SearchDefaultOption` | `InputSearchDefaultOption` | interface |
| `SearchGetOptionIdHandler` | `InputSearchGetOptionIdHandler` | type |
| `SearchGetOptionLabelHandler` | `InputSearchGetOptionLabelHandler` | type |
| `SearchLabelConfig` | `InputSearchLabelConfig` | type |
| `SearchLocales` | `InputSearchLocales` | interface |
| `SearchOption` | `InputSearchOption` | type |
| `SearchOptionId` | `InputSearchOptionId` | type |
| `SearchOptionList` | `InputSearchOptionList` | type |
| `SidePanelActionsConfig` | `CanvasModalActionsConfig` | type |
| `SidePanelAriaProps` | `CanvasModalAriaProps` | type |
| `SidePanelCloseDetails` | `CanvasModalCloseDetails` | interface |
| `SidePanelCloseReason` | `CanvasModalCloseReason` | enum |
| `SidePanelLocalesType` | `CanvasModalLocalesType` | type |
| `SidePanelResizeDetails` | `CanvasModalResizeDetails` | interface |
| `StickyBarButtonItem` | `TopNavStickyButtonItem` | interface |
| `StickyBarLocales` | `TopNavStickyLocales` | interface |
| `StickyBarTabItem` | `TopNavStickyTabItem` | interface |
| `StickyBarVariants` | `TopNavStickyVariants` | type |
| `TextareaInputChangeEventDetail` | `InputTextAreaChangeEventDetail` | type |
| `TextareaInputLocales` | `InputTextAreaLocales` | interface |
| `TextareaInputValue` | `InputTextAreaValue` | type |
| `TextareaLabelConfig` | `InputTextAreaLabelConfig` | type |
| `TimePickerChangeEventDetails` | `InputTimePickerChangeEventDetails` | interface |
| `TimePickerLocaleTypes` | `InputTimePickerLocaleTypes` | interface |
| `WppArtefact` | `WppArtifactCanvas` | const |
| `WppArtefactCustomEvent` | `WppArtifactCanvasCustomEvent` | interface |
| `WppAutocomplete` | `WppSelectAutocomplete` | const |
| `WppAutocompleteCustomEvent` | `WppSelectAutocompleteCustomEvent` | interface |
| `WppBreadcrumb` | `WppBreadcrumbs` | const |
| `WppBreadcrumbAriaProps` | `WppBreadcrumbsAriaProps` | type |
| `WppBreadcrumbCustomEvent` | `WppBreadcrumbsCustomEvent` | interface |
| `WppButton` | `WppRegularButton` | const |
| `WppButtonCustomEvent` | `WppRegularButtonCustomEvent` | interface |
| `WppChatConversation` | `WppChat` | const |
| `WppChatConversationCustomEvent` | `WppChatCustomEvent` | interface |
| `WppChatConversationMessage` | `WppChatMessage` | const |
| `WppChatConversationMessageCustomEvent` | `WppChatMessageCustomEvent` | interface |
| `WppChatReference` | `WppChatQuote` | const |
| `WppChatReferenceCustomEvent` | `WppChatQuoteCustomEvent` | interface |
| `WppChatThinking` | `WppChatStatus` | const |
| `WppCounter` | `WppInputCounter` | const |
| `WppCounterCustomEvent` | `WppInputCounterCustomEvent` | interface |
| `WppDatepicker` | `WppInputDatePicker` | const |
| `WppDatepickerCustomEvent` | `WppInputDatePickerCustomEvent` | interface |
| `WppExpandableCard` | `WppCardExpandable` | const |
| `WppExpandableCardCustomEvent` | `WppCardExpandableCustomEvent` | interface |
| `WppFloatingButton` | `WppFloatingActionButton` | const |
| `WppFocusArtefact` | `WppArtifactFocus` | const |
| `WppFocusArtefactCustomEvent` | `WppArtifactFocusCustomEvent` | interface |
| `WppLegend` | `WppDataVizLegend` | const |
| `WppMenuContext` | `WppDropdownMenu` | const |
| `WppMenuContextCustomEvent` | `WppDropdownMenuCustomEvent` | interface |
| `WppOverlay` | `WppBackdrop` | const |
| `WppOverlayCustomEvent` | `WppBackdropCustomEvent` | interface |
| `WppRichtext` | `WppInputRichText` | const |
| `WppRichtextCommonStyles` | `WppInputRichTextCommonStyles` | const |
| `WppRichtextCustomEvent` | `WppInputRichTextCustomEvent` | interface |
| `WppRichtextHtml` | `WppInputRichTextHtml` | const |
| `WppRichtextIconLoader` | `WppInputRichTextIconLoader` | const |
| `WppRichtextMarkdown` | `WppInputRichTextMarkdown` | const |
| `WppRichtextView` | `WppInputRichTextView` | const |
| `WppSearch` | `WppInputSearch` | const |
| `WppSearchCustomEvent` | `WppInputSearchCustomEvent` | interface |
| `WppSidePanel` | `WppCanvasModal` | const |
| `WppSidePanelCustomEvent` | `WppCanvasModalCustomEvent` | interface |
| `WppStickyBar` | `WppTopNavSticky` | const |
| `WppStickyBarCustomEvent` | `WppTopNavStickyCustomEvent` | interface |
| `WppTextareaInput` | `WppInputTextArea` | const |
| `WppTextareaInputCustomEvent` | `WppInputTextAreaCustomEvent` | interface |
| `WppTimePicker` | `WppInputTimePicker` | const |
| `WppTimePickerCustomEvent` | `WppInputTimePickerCustomEvent` | interface |

### 5.4 Type members and locale keys

A member shown as — was deprecated and is removed: delete it from the app's objects (a TypeScript excess-property error points at each).

| Type | Kit member | Member now |
|---|---|---|
| `ChatInputConfig` | `charactersLimit` | — (removed, as `WppChatInput`'s) |
| `ChatInputConfig` | `models` | `modelOptions` |
| `ChatInputConfig` | `selectedModel` | `model` |
| `ChatMessage` | `menuContextListItems` | — (removed: use `actionButtonsConfig`) |
| `ActionButtonDataConfig` | `text` | — (removed with `sourcesActionConfig`) |
| `ChatInputConfig` | `enableAttach` | — (removed, as `WppChatInput`'s) |
| `ChatInputConfig` | `placeholder` | — (removed: use `locales.placeholder`) |
| `ChatInputConfig` | `textareaAriaLabel` | — (removed: use `ariaProps.textarea.label`) |
| `ChatInputConfig` | `textareaId` | — (removed: use `htmlAttributes.textarea.id`) |
| `ChatInputConfig` | `textareaName` | — (removed: use `htmlAttributes.textarea.name`) |
| `ChatInputConfig` | `withSelect` | — (removed: use `modelOptions`) |
| `ChatMessage` | `sourcesActionConfig` | — (removed: use `tokenCount`) |
| `ChatNodeLocales` | `likeMessageAction` | — (removed: not used) |
| `ChatNodeLocales` | `dislikeMessageAction` | — (removed: not used) |
| `ChatNodeLocales` | `regenerateMessageAction` | — (removed: not used) |
| `ChatNodeModel` | `icon` | — (removed: use `logo`; without one the avatar shows the `label`'s initials) |
| `FileItemType` / `FileMetaData` | `isLoading` | — (removed: use `status: 'uploading'`) |
| `TiptapRange` | `index` | — (removed: use `from`) |
| `TiptapRange` | `length` | — (removed: use `to - from`) |
| `VideoPlayerLocales` | `playButtonAriaLabel` | — (removed: use `playPauseButtonArealLabels`) |
| `VideoPlayerLocales` | `captionButtonAriaLabel` | — (removed: use `showCaptionsButtonAriaLabel` / `hideCaptionsButtonAriaLabel`) |
| `VideoPlayerLocales` | `volumeButtonAriaLabel` | — (removed: use `muteButtonAriaLabel` / `unmuteButtonAriaLabel`) |
| `VideoPlayerLocales` | `fullscreenButtonAriaLabel` | — (removed: use `enterFullscreenButtonAriaLabel` / `exitFullscreenButtonAriaLabel`) |
| `VideoPlayerLocales` | `videoProgressAriaLabel` | — (removed: use `videoProgressLabel`) |
| `VideoPlayerLocales` | `videoCaptionsAriaLabel` | — (removed: not used) |

New optional members (locale keys and others) are listed in the component's §6 section.

### 5.5 Constants and `Z_INDEX` keys

`Z_INDEX` (exported from the entry; values unchanged):

| Kit key | Key now |
|---|---|
| `Z_INDEX.DATE_PICKER` | `Z_INDEX.INPUT_DATE_PICKER` |
| `Z_INDEX.TIME_PICKER` | `Z_INDEX.INPUT_TIME_PICKER` |
| `Z_INDEX.OVERLAY` | `Z_INDEX.BACKDROP` |
| `Z_INDEX.STICKY_BAR` | `Z_INDEX.TOP_NAV_STICKY` |
| `Z_INDEX.NAV_SIDEBAR` | removed, with `WppNavSidebar` |
| `Z_INDEX.TOPBAR` | removed, with `WppTopbar` |
| `Z_INDEX.TOPBAR_MENU` | removed, with `WppTopbarItem` |

Named constants exported from the entry:

| Kit name | Name now |
|---|---|
| `RICHTEXT_UPLOAD_REQUEST_EVENT` | `INPUT_RICH_TEXT_UPLOAD_REQUEST_EVENT` |
| `richtextUploadTypes` | `inputRichTextUploadTypes` |

Constants in a component's own `consts` module, **not exported from the package entry**: an app that used one imports it from `@wppopen/components-library-react/lib/components/<Name>/consts.js`, under its name now.

| Component | Kit name | Name now |
|---|---|---|
| `WppArtifactCanvas` | `MAXIMUM_ARTEFACT_HEIGHT` | `MAXIMUM_ARTIFACT_CANVAS_HEIGHT` |
| `WppColorPicker` | `DEFAULT_THEME_SECTIONS` | removed |
| `WppColorPicker` | `THEME_VARIABLES` | removed |
| `WppInputRichText` | `RICHTEXT_UPLOAD_REQUEST_EVENT` | `INPUT_RICH_TEXT_UPLOAD_REQUEST_EVENT` |
| `WppInputRichText` | `richtextUploadTypes` | `inputRichTextUploadTypes` |
| `WppCanvasModal` | `SIDE_PANEL_KEYBOARD_STEP` | `CANVAS_MODAL_KEYBOARD_STEP` |
| `WppCanvasModal` | `SIDE_PANEL_MAX_WIDTH` | `CANVAS_MODAL_MAX_WIDTH` |
| `WppCanvasModal` | `SIDE_PANEL_MIN_WIDTH` | `CANVAS_MODAL_MIN_WIDTH` |
| `WppCanvasModal` | `SidePanelCloseReason` | `CanvasModalCloseReason` |
| `WppInputTimePicker` | `TIME_PICKER_LOCALES_DEFAULTS` | `INPUT_TIME_PICKER_LOCALES_DEFAULTS` |

### 5.6 Events

Only `WppSidePanel`'s events were renamed with the component; every other event name is unchanged (checked across every `onWpp*` prop). One event is removed: `WppInput`'s deprecated `wppChangeExtra` (`onWppChangeExtra`, detail `WppChangeExtraEventDetail`); listen to `wppChange` (`onWppChange`), whose `detail.value` is the formatted value and `detail.rawValue` the value without its mask (sent when a mask applies).

| Kit event | Kit prop | Event now | Prop now |
|---|---|---|---|
| `wppSidePanelClose` | `onWppSidePanelClose` | `wppCanvasModalClose` | `onWppCanvasModalClose` |
| `wppSidePanelCloseComplete` | `onWppSidePanelCloseComplete` | `wppCanvasModalCloseComplete` | `onWppCanvasModalCloseComplete` |
| `wppSidePanelCloseStart` | `onWppSidePanelCloseStart` | `wppCanvasModalCloseStart` | `onWppCanvasModalCloseStart` |
| `wppSidePanelOpenComplete` | `onWppSidePanelOpenComplete` | `wppCanvasModalOpenComplete` | `onWppCanvasModalOpenComplete` |
| `wppSidePanelOpenStart` | `onWppSidePanelOpenStart` | `wppCanvasModalOpenStart` | `onWppCanvasModalOpenStart` |
| `wppSidePanelResize` | `onWppSidePanelResize` | `wppCanvasModalResize` | `onWppCanvasModalResize` |

### 5.7 Classes and test ids

Each renamed component's root class follows its tag (§4). Also:

| Kit / earlier | Now | Where |
|---|---|---|
| `wpp-artefact` | `wpp-artifact-canvas` | root class of WppArtifactCanvas |
| `wpp-autocomplete` | `wpp-select-autocomplete` | root class of WppSelectAutocomplete |
| `wpp-breadcrumb` | `wpp-breadcrumbs` | root class of WppBreadcrumbs |
| `wpp-button` | `wpp-regular-button` | root class of WppRegularButton |
| `wpp-chat-conversation` | `wpp-chat` | root class of WppChat |
| `wpp-chat-conversation-message` | `wpp-chat-message` | root class of WppChatMessage |
| `wpp-chat-reference` | `wpp-chat-quote` | root class of WppChatQuote |
| `wpp-chat-thinking` | `wpp-chat-status` | root class of WppChatStatus |
| `wpp-counter` | `wpp-input-counter` | root class of WppInputCounter |
| `wpp-datepicker` | `wpp-input-date-picker` | root class of WppInputDatePicker |
| `wpp-expandable-card` | `wpp-card-expandable` | root class of WppCardExpandable |
| `wpp-floating-button` | `wpp-floating-action-button` | root class of WppFloatingActionButton |
| `wpp-focus-artefact` | `wpp-artifact-focus` | root class of WppArtifactFocus |
| `wpp-legend` | `wpp-data-viz-legend` | root class of WppDataVizLegend |
| `wpp-menu-context` | `wpp-dropdown-menu` | root class of WppDropdownMenu |
| `wpp-overlay` | `wpp-backdrop` | root class of WppBackdrop |
| `wpp-richtext` | `wpp-input-rich-text` | root class of WppInputRichText |
| `wpp-richtext-common-styles` | `wpp-input-rich-text-common-styles` | root class of WppInputRichTextCommonStyles |
| `wpp-richtext-html` | `wpp-input-rich-text-html` | root class of WppInputRichTextHtml |
| `wpp-richtext-icon-loader` | `wpp-input-rich-text-icon-loader` | root class of WppInputRichTextIconLoader |
| `wpp-richtext-markdown` | `wpp-input-rich-text-markdown` | root class of WppInputRichTextMarkdown |
| `wpp-richtext-view` | `wpp-input-rich-text-view` | root class of WppInputRichTextView |
| `wpp-search` | `wpp-input-search` | root class of WppInputSearch |
| `wpp-side-panel` | `wpp-canvas-modal` | root class of WppCanvasModal |
| `wpp-sticky-bar` | `wpp-top-nav-sticky` | root class of WppTopNavSticky |
| `wpp-textarea-input` | `wpp-input-text-area` | root class of WppInputTextArea |
| `wpp-time-picker` | `wpp-input-time-picker` | root class of WppInputTimePicker |
| `wpp-side-panel-wrapper` | `wpp-canvas-modal-wrapper` | WppCanvasModal root (second class) |
| `wpp-menu-context-wrapper` | `wpp-dropdown-menu-wrapper` | WppDropdownMenu |
| `wpp-selected-handle` | removed | WppHandle: `isSelected` removed |
| `wpp-loading-handle` | removed | WppHandle: `isLoading` removed |
| `data-testid="wpp-side-panel-resize-handle"` | `data-testid="wpp-canvas-modal-resize-handle"` | WppCanvasModal resize handle |

Ids a component generates (`wpp-select-autocomplete-input…`, `wpp-input-search-listbox…`, `wpp-input-date-picker-popup…`, `wpp-input-time-picker-input…`) carry a unique suffix and were never stable: do not select on them.

### 5.8 CSS variables

| Kit | Now | Note |
|---|---|---|
| `--wpp-menu-context-bg-color` | `--wpp-dropdown-menu-bg-color` | read by `global.css` for `WppDropdownMenu` lists |
| `--wpp-menu-context-list-border-radius` | `--wpp-dropdown-menu-list-border-radius` | read by `global.css` for `WppDropdownMenu` lists |
| `--wpp-menu-context-list-box-shadow` | `--wpp-dropdown-menu-list-box-shadow` | read by `global.css` for `WppDropdownMenu` lists |
| `--wpp-menu-context-list-box-width` | `--wpp-dropdown-menu-list-box-width` | read by `global.css` for `WppDropdownMenu` lists |
| `--wpp-menu-context-list-max-height` | `--wpp-dropdown-menu-list-max-height` | read by `global.css` for `WppDropdownMenu` lists |
| `--wpp-menu-context-list-padding` | `--wpp-dropdown-menu-list-padding` | read by `global.css` for `WppDropdownMenu` lists |
| `--custom-menu-context-width` | `--custom-dropdown-menu-width` | set on the list by `WppDropdownMenu` from its list width; read by `global.css`. An app that set the old name on the list sets the new one |
| `--wpp-topbar-menu-list-max-height` | — | went with `WppTopbar` |
| Theme 1.0 tokens (`--wpp-grey-color-*`, `--wpp-primary-color-*`, `--wpp-brand-color*`, `--wpp-typography-<1.0 type>-*`, `--wpp-overlay-bg-color` …) | — | not declared or read; restyle on Theme 2.0's semantic tokens (§3) |
| per-component settings (`--wpp-button-*`, `--wpp-spinner-padding-*`, `--wpp-inline-message-*`, `--wpp-tree-item-width` …) | — | not read (§3); `--wpp-list-item-width` and the `--wpp-grid-*` settings still are |

### 5.9 Names kept on purpose

These still carry the kit's (or an older) wording. **Do not rename them.**

- `wppSearchChange` and `wppSearchValueChange` (events of `WppInputSearch`, `WppSelectAutocomplete` and `WppPopover`): their props stay `onWppSearchChange` / `onWppSearchValueChange`.
- Global popup classes `wpp-datepicker-portal` (`WppInputDatePicker`'s calendar) and `wpp-time-picker-portal` (`WppInputTimePicker`'s dropdown).
- `WppInputTimePicker`'s locale key `timePickerLabel`.
- `WppPillGroup` (not `PillsGroup`), `WppToast` and `WppToastContainer`.
- `message` on `WppInlineMessage`, `WppToast` and `WppChatAlert`, every event detail's `message` field, the `InlineMessage` type and the `INLINE_MESSAGE_TYPES` constant.
- `InputMessageTypes` and `MessageTypes` (the types of `helperTextType` and of messages).
- `WppSideModal`'s `wpp-overlay-hidden` class and the `withTransparentOverlay` prop of `WppModal` and `WppFullScreenModal` (they still say "overlay" though `WppOverlay` is now `WppBackdrop`).
- The size classes on roots: `wpp-size-s`, `wpp-size-m`, `wpp-size-l` (for `sm`, `md`, `lg`) where the kit had them.
- `ChatInputSelectedModel`, `ChatInputModel`, `ChatNodeSelectedModel`, `ChatNodeModel` and the other model types (only the props were renamed); `WppMediaViewer`'s `models`.
- `TiptapRichtextLocales`, `TiptapChangeEventDetail`, `TiptapSelectionChangeEventDetail`, `TiptapUploadRequestEventDetail`, `tiptapUploadTypes`, `TIPTAP_UPLOAD_REQUEST_EVENT`, `tiptapFormats`, `tiptapSources` (Tiptap-named rich-text types and constants).
- The `.characters-limit` class inside `WppInputRichText`.
- `Z_INDEX.AUTOCOMPLETE`, `Z_INDEX.SEARCH`, `Z_INDEX.CONTEXT_MENU`, `Z_INDEX.SIDE_MODAL`, `Z_INDEX.MENU_LIST`, `Z_INDEX.POPOVER`, `Z_INDEX.COLOR_PICKER`.
- `WppBasicNode`'s and `WppChatNode`'s settings action detail `icon: 'wpp-icon-gear'` (the button draws Figma's Tune icon).
- `isDarkTheme` props (no effect), `TypographyType` (now an alias of `TypographyStyle`).

### 5.10 Removed exports

Types and components the kit exported that are gone, with no replacement unless the note says so.

| Name | Kind | Went with |
|---|---|---|
| `AutocompleteDefaultOption` | interface | `WppLegacyAutocomplete` |
| `MaskitoNumberParams` | type | not removed: Maskito's own type, which the kit re-exported from `dist/types/components`; import it from `@maskito/kit` |
| `AutocompleteExtendedOption` | type | `WppLegacyAutocomplete` |
| `AutocompleteLabelConfig` | type | `WppLegacyAutocomplete` |
| `AutocompleteOptionId` | type | `WppLegacyAutocomplete` |
| `AutocompleteOptionList` | type | `WppLegacyAutocomplete` |
| `AvatarConfig` | interface | `WppChat`'s and `WppChatMessage`'s avatar props (deprecated) |
| `From100to1000` | type | Theme 1.0 |
| `From1to10` | type | Theme 1.0 |
| `GetOptionIdHandler` | type | `WppLegacyAutocomplete` |
| `GetOptionLabelHandler` | type | `WppLegacyAutocomplete` |
| `LegacyAutocompleteChangeEventDetail` | type | `WppLegacyAutocomplete` |
| `LegacyAutocompleteLocales` | interface | `WppLegacyAutocomplete` |
| `LegacyAvatarChangeEventDetail` | interface | `WppLegacyAvatar` |
| `LegacyStickyBarLocales` | interface | `WppLegacyStickyBar` |
| `LegacyStickyBarVariants` | type | `WppLegacyStickyBar` |
| `NavSidebarItemEventDetail` | interface | `WppNavSidebar` |
| `NavigationItemEventDetail` | interface | `WppTopbar` |
| `NavigationState` | interface | `WppTopbar` |
| `ThemeBorder` | type | Theme 1.0 |
| `ThemeCatDataviz` | type | Theme 1.0 |
| `ThemeColor` | type | Theme 1.0 |
| `ThemeColorDataviz` | type | Theme 1.0 |
| `ThemeColorState` | type | Theme 1.0 |
| `ThemeFont` | type | Theme 1.0 |
| `ThemeIcon` | type | Theme 1.0 |
| `ThemeOverlay` | type | Theme 1.0 |
| `ThemeSeqDataviz` | type | Theme 1.0 |
| `ThemeSurface` | type | Theme 1.0 |
| `ThemeText` | type | Theme 1.0 |
| `ThemeTypography` | type | Theme 1.0 |
| `ThemeTypography2XL` | type | Theme 1.0 |
| `ThemeTypography2XS` | type | Theme 1.0 |
| `ThemeTypography3XL` | type | Theme 1.0 |
| `ThemeTypography4XL` | type | Theme 1.0 |
| `ThemeTypography5XL` | type | Theme 1.0 |
| `ThemeTypography6XL` | type | Theme 1.0 |
| `ThemeTypography7XL` | type | Theme 1.0 |
| `ThemeTypography8XL` | type | Theme 1.0 |
| `ThemeTypography9XL` | type | Theme 1.0 |
| `ThemeTypographyL` | type | Theme 1.0 |
| `ThemeTypographyM` | type | Theme 1.0 |
| `ThemeTypographyS` | type | Theme 1.0 |
| `ThemeTypographyStyles` | type | Theme 1.0 |
| `ThemeTypographyXL` | type | Theme 1.0 |
| `ThemeTypographyXS` | type | Theme 1.0 |
| `TopbarChangeEventDetail` | type | `WppTopbar` |
| `WppLegacyAutocomplete` | const | `WppLegacyAutocomplete` |
| `WppLegacyAutocompleteCustomEvent` | interface | `WppLegacyAutocomplete` |
| `WppLegacyAvatar` | const | `WppLegacyAvatar` |
| `WppLegacyAvatarCustomEvent` | interface | `WppLegacyAvatar` |
| `WppLegacyCounter` | const | `WppLegacyCounter` |
| `WppLegacyCounterCustomEvent` | interface | `WppLegacyCounter` |
| `WppLegacyStickyBar` | const | `WppLegacyStickyBar` |
| `WppLegacyStickyBarCustomEvent` | interface | `WppLegacyStickyBar` |
| `WppLegacyTopbar` | const | `WppLegacyTopbar` |
| `WppLegacyTopbarCustomEvent` | interface | `WppLegacyTopbar` |
| `WppLegacyTopbarItem` | const | `WppLegacyTopbarItem` |
| `WppLegacyTopbarItemCustomEvent` | interface | `WppLegacyTopbarItem` |
| `WppNavSidebar` | const | `WppNavSidebar` |
| `WppNavSidebarCustomEvent` | interface | `WppNavSidebar` |
| `WppNavSidebarItem` | const | `WppNavSidebarItem` |
| `WppNavSidebarItemCustomEvent` | interface | `WppNavSidebarItem` |
| `WppNavigationItem` | const | `WppNavigationItem` |
| `WppNavigationItemCustomEvent` | interface | `WppNavigationItem` |
| `WppTopbar` | const | `WppTopbar` |
| `WppTopbarCustomEvent` | interface | `WppTopbar` |
| `WppTopbarItem` | const | `WppTopbarItem` |
| `WppTopbarItemCustomEvent` | interface | `WppTopbarItem` |
| `PillSize` | type | `WppPill`'s `size` (deprecated) |
| `WppChangeExtraEventDetail` | interface | `WppInput`'s `wppChangeExtra` event (deprecated) |

### 5.11 Props kept that do nothing

Accepted so kit code compiles, with no effect:

| Component | Prop | Note |
|---|---|---|
| `WppInputDatePicker` | `appendToListWrapper` | the calendar always opens on the page's highest container (`#root`, `#app` or `body`) |
| `WppInputRichText` | `bounds` | not read |
| `WppInputRichText` | `scrollingContainer` | not read |
| `WppInputRichText` | `strict` | not read |
| `WppInputRichTextView` | `modules` | not read by the view |
| `WppInputRichTextView` | `name` | not read: the view has no form value |
| `WppInputRichTextView` | `strict` | not read by the view |
| `WppInputTextArea` | `size` | `sm` and `md` draw the same field |
| `WppLabel` | `description` | not read: the tooltip shows `config.description` |
| `WppRadio` | `size` | `sm` and `md` draw the same 20 px circle, as the kit's |
| `WppRegularButton` | `formAction` | the form's own `action` applies |
| `WppRegularButton` | `formEncType` | the form's own `enctype` applies |
| `WppRegularButton` | `formMethod` | the form's own `method` applies |
| `WppRegularButton` | `formNoValidate` | a submit still validates the form first |
| `WppRegularButton` | `formTarget` | the form's own `target` applies |
| `WppSegmentedControl` | `variant` | set `variant` (`text` or `icon`) on each item; it changed nothing in the kit either |
| `WppStep` | `width` | read by nothing, as in the kit: a horizontal step's width is the stepper's |
| `WppToggle` | `size` | `sm` and `md` draw the same 34 x 20 px switch, as in the kit |
| `WppTreeItem` | `text` | not drawn; the title is `item.title` |
| `WppVideoPlayer` | `locales.languageMenuAriaLabel` | accepted, but not read |

### 5.12 Removed slots

Deprecated slots that are gone: content an app still puts in one is no longer drawn (React passes it through, nothing renders it).

| Component | Slot | Instead |
|---|---|---|
| `WppChatInput` | `select` | the model selector, from `modelOptions` |
| `WppChatNode` | `left-icon` | nothing: it was never shown; the header always shows the Service icon |
| `WppFullScreenModal` | `actions` | `actionsConfig` |
| `WppInput` | `icon-end` | nothing: only the clear icon sits at the end of the field |
| `WppModal` | `actions` | `actionsConfig` |
| `WppSideModal` | `actions` | `actionsConfig` |

---

## 6. Per-component differences

One page per component in [`components/`](./components/), named by its Open Next name (`components/WppAccordion.md`): read only the pages of the components the app uses. Each has:

- **To do**: the code changes the app must make for this component (its renames and removals from §4–§5, and any behaviour it must adapt to).
- **Differences from the kit**: what the app's code or tests may depend on that works differently now (events, focus, accessible names, rendered markup, sizes). Most need no code change.

Visuals follow Figma and Theme 2.0, so expect every component's screenshots to change; the pages do not list colour, spacing or typography changes. A component in the §4 map with no page differs from the kit only as §3–§5 say.

| Component | Kit name | To-do items |
|---|---|---|
| [Icons (`WppIcon*`)](./components/Icons.md) | `WppIcon*` (unchanged) | 1 |
| [WppAccordion](./components/WppAccordion.md) | (unchanged) | 2 |
| [WppActionButton](./components/WppActionButton.md) | (unchanged) | — |
| [WppArtifactCanvas](./components/WppArtifactCanvas.md) | `WppArtefact` | 5 |
| [WppArtifactFocus](./components/WppArtifactFocus.md) | `WppFocusArtefact` | 3 |
| [WppAudioPlayer](./components/WppAudioPlayer.md) | (unchanged) | — |
| [WppAvatar](./components/WppAvatar.md) | (unchanged) | 1 |
| [WppAvatarGroup](./components/WppAvatarGroup.md) | (unchanged) | 1 |
| [WppBackdrop](./components/WppBackdrop.md) | `WppOverlay` | 2 |
| [WppBackToTopButton](./components/WppBackToTopButton.md) | (unchanged) | — |
| [WppBanner](./components/WppBanner.md) | (unchanged) | — |
| [WppBasicNode](./components/WppBasicNode.md) | (unchanged) | — |
| [WppBreadcrumbs](./components/WppBreadcrumbs.md) | `WppBreadcrumb` | 2 |
| [WppCanvasModal](./components/WppCanvasModal.md) | `WppSidePanel` | 10 |
| [WppCard](./components/WppCard.md) | (unchanged) | 2 |
| [WppCardExpandable](./components/WppCardExpandable.md) | `WppExpandableCard` | 3 |
| [WppCardGroup](./components/WppCardGroup.md) | (unchanged) | 1 |
| [WppChat](./components/WppChat.md) | `WppChatConversation` | 5 |
| [WppChatAlert](./components/WppChatAlert.md) | (unchanged) | — |
| [WppChatInput](./components/WppChatInput.md) | (unchanged) | 11 |
| [WppChatMessage](./components/WppChatMessage.md) | `WppChatConversationMessage` | 6 |
| [WppChatNode](./components/WppChatNode.md) | (unchanged) | 9 |
| [WppChatQuote](./components/WppChatQuote.md) | `WppChatReference` | 2 |
| [WppChatStatus](./components/WppChatStatus.md) | `WppChatThinking` | 1 |
| [WppCheckbox](./components/WppCheckbox.md) | (unchanged) | 3 |
| [WppCheckboxGroup](./components/WppCheckboxGroup.md) | (unchanged) | 4 |
| [WppColorPicker](./components/WppColorPicker.md) | (unchanged) | 2 |
| [WppDataVizLegend](./components/WppDataVizLegend.md) | `WppLegend` | 1 |
| [WppDivider](./components/WppDivider.md) | (unchanged) | — |
| [WppDropdownMenu](./components/WppDropdownMenu.md) | `WppMenuContext` | 4 |
| [WppFileUpload](./components/WppFileUpload.md) | (unchanged) | 4 |
| [WppFileUploadItem](./components/WppFileUploadItem.md) | (unchanged) | 1 |
| [WppFloatingActionButton](./components/WppFloatingActionButton.md) | `WppFloatingButton` | 2 |
| [WppFloatingToolbar](./components/WppFloatingToolbar.md) | (unchanged) | — |
| [WppFullScreenModal](./components/WppFullScreenModal.md) | (unchanged) | 1 |
| [WppGrid](./components/WppGrid.md) | (unchanged) | — |
| [WppHandle](./components/WppHandle.md) | (unchanged) | 5 |
| [WppInlineEdit](./components/WppInlineEdit.md) | (unchanged) | — |
| [WppInlineMessage](./components/WppInlineMessage.md) | (unchanged) | 2 |
| [WppInput](./components/WppInput.md) | (unchanged) | 7 |
| [WppInputCounter](./components/WppInputCounter.md) | `WppCounter` | 7 |
| [WppInputDatePicker](./components/WppInputDatePicker.md) | `WppDatepicker` | 7 |
| [WppInputRichText](./components/WppInputRichText.md) | `WppRichtext` | 10 |
| [WppInputRichTextCommonStyles](./components/WppInputRichTextCommonStyles.md) | `WppRichtextCommonStyles` | 2 |
| [WppInputRichTextHtml](./components/WppInputRichTextHtml.md) | `WppRichtextHtml` | 1 |
| [WppInputRichTextIconLoader](./components/WppInputRichTextIconLoader.md) | `WppRichtextIconLoader` | 1 |
| [WppInputRichTextMarkdown](./components/WppInputRichTextMarkdown.md) | `WppRichtextMarkdown` | 1 |
| [WppInputRichTextView](./components/WppInputRichTextView.md) | `WppRichtextView` | 3 |
| [WppInputSearch](./components/WppInputSearch.md) | `WppSearch` | 7 |
| [WppInputTextArea](./components/WppInputTextArea.md) | `WppTextareaInput` | 8 |
| [WppInputTimePicker](./components/WppInputTimePicker.md) | `WppTimePicker` | 9 |
| [WppLabel](./components/WppLabel.md) | (unchanged) | 2 |
| [WppListItem](./components/WppListItem.md) | (unchanged) | 1 |
| [WppLoadMore](./components/WppLoadMore.md) | (unchanged) | — |
| [WppMediaViewer](./components/WppMediaViewer.md) | (unchanged) | — |
| [WppModal](./components/WppModal.md) | (unchanged) | 3 |
| [WppMoreButton](./components/WppMoreButton.md) | (unchanged) | 1 |
| [WppPagination](./components/WppPagination.md) | (unchanged) | — |
| [WppPaginationItem](./components/WppPaginationItem.md) | (unchanged) | 1 |
| [WppPill](./components/WppPill.md) | (unchanged) | 3 |
| [WppPillGroup](./components/WppPillGroup.md) | (unchanged) | 1 |
| [WppPopover](./components/WppPopover.md) | (unchanged) | 1 |
| [WppProgressIndicator](./components/WppProgressIndicator.md) | (unchanged) | 1 |
| [WppRadio](./components/WppRadio.md) | (unchanged) | 1 |
| [WppRadioGroup](./components/WppRadioGroup.md) | (unchanged) | 4 |
| [WppRegularButton](./components/WppRegularButton.md) | `WppButton` | 2 |
| [WppSegmentedControl](./components/WppSegmentedControl.md) | (unchanged) | 2 |
| [WppSegmentedControlItem](./components/WppSegmentedControlItem.md) | (unchanged) | 1 |
| [WppSelect](./components/WppSelect.md) | (unchanged) | 5 |
| [WppSelectAutocomplete](./components/WppSelectAutocomplete.md) | `WppAutocomplete` | 7 |
| [WppSideModal](./components/WppSideModal.md) | (unchanged) | 2 |
| [WppSkeleton](./components/WppSkeleton.md) | (unchanged) | — |
| [WppSlider](./components/WppSlider.md) | (unchanged) | 1 |
| [WppSpinner](./components/WppSpinner.md) | (unchanged) | 2 |
| [WppStep](./components/WppStep.md) | (unchanged) | 1 |
| [WppStepper](./components/WppStepper.md) | (unchanged) | 1 |
| [WppTab](./components/WppTab.md) | (unchanged) | 1 |
| [WppTabs](./components/WppTabs.md) | (unchanged) | 1 |
| [WppTag](./components/WppTag.md) | (unchanged) | 1 |
| [WppToast](./components/WppToast.md) | (unchanged) | 1 |
| [WppToastContainer](./components/WppToastContainer.md) | (unchanged) | 1 |
| [WppToggle](./components/WppToggle.md) | (unchanged) | 2 |
| [WppTooltip](./components/WppTooltip.md) | (unchanged) | 1 |
| [WppTopNavSticky](./components/WppTopNavSticky.md) | `WppStickyBar` | 4 |
| [WppTree](./components/WppTree.md) | (unchanged) | 1 |
| [WppTreeItem](./components/WppTreeItem.md) | (unchanged) | — |
| [WppTypography](./components/WppTypography.md) | (unchanged) | 1 |
| [WppVideoPlayer](./components/WppVideoPlayer.md) | (unchanged) | 6 |

## 7. Known gaps

What this guide does not cover; check these by hand.

1. **Kit 4.8.0 is the baseline.** Every kit name and behaviour here is 4.8.0's, the latest 4.x release. An app on an earlier 4.x kit may rely on behaviour that changed before 4.8: upgrade it to 4.8 first where that is practical.
2. **Stylesheet paths and the loader.** The kit's stylesheet files ship under the same names (§2), but the paths an app imported them from, and the kit's custom-element loader, depend on the app: find them in its code.
