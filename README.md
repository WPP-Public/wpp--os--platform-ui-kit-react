# @wppopen/components-library-react

The WPP Open design system as React and TypeScript components.

> This file is the README of the public repository, `WPP-Public/wpp--os--platform-ui-kit-react`, copied there as `README.md` with each release.

## Install

Each release is a tag of this repository. Install one by its tag:

```sh
npm install "git+https://github.com/WPP-Public/wpp--os--platform-ui-kit-react.git#v5.0.0"
```

The app's `package.json` then names the tag; a later release is the same line with its tag:

```json
"@wppopen/components-library-react": "git+https://github.com/WPP-Public/wpp--os--platform-ui-kit-react.git#v5.0.0"
```

**Requires** React and React DOM 18 (peer dependencies, `^18.0.0`) and Node `^20.19.0 || >=22.12.0`. The other runtime dependencies come with the package.

**Moving from 4.x:** [`docs/migration/README.md`](./docs/migration/README.md), shipped in the package, lists every change an app makes; [`docs/migration/kit-map.json`](./docs/migration/kit-map.json) holds the same as data, for scripts.

## Use

Import the theme and the base styles once, at the app's entry, then the components from the package:

```tsx
import '@wppopen/components-library-react/lib/theme/wpp-theme.css' // the theme's CSS variables
import '@wppopen/components-library-react/lib/theme/global.css'    // base and popup styles

import { WppRegularButton, WppInput } from '@wppopen/components-library-react'
import type { Components, JSX } from '@wppopen/components-library-react'
```

Every component, type and utility comes from the one entry. The other stylesheets ship beside these two, under `lib/theme/`: `reset.css`, `typography.scss`, `scrollbar.scss`, `grid.css`, `swiper.css`, `datepicker.css`, `ag-theme-wpp.css`, `ag-theme-wpp-v33.css` and `wpp-theme.json`.

**Several versions on one page** (micro-frontends): class names, `@keyframes` and the popup styles in `global.css` are scoped to each version, so two versions on one page do not restyle each other. The `--wpp-*` theme variables and the global reset are shared: one theme per page.
