# @wppopen/components-library-react

The WPP Open design system as React and TypeScript components.

## Versions

- **v5.0.0 and above** are a different library, built for the Open Next platform: React and TypeScript components, with no Stencil runtime.
- **Below v5.0.0** (the v4.x tags), the builds are from the Stencil library: its components and their React wrapper.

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
