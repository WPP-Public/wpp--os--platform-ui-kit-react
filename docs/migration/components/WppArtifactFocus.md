# WppArtifactFocus: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppArtifactFocus` alone.

Kit and now: `WppFocusArtefact` / `wpp-focus-artefact` → `WppArtifactFocus` / `wpp-artifact-focus`

**To do**

- Rename `WppFocusArtefact` → `WppArtifactFocus` (and `HTMLWppFocusArtefactElement` → `HTMLWppArtifactFocusElement`, `WppFocusArtefactCustomEvent` → `WppArtifactFocusCustomEvent`, `JSX.WppFocusArtefact` / `Components.WppFocusArtefact`, root class `.wpp-focus-artefact` → `.wpp-artifact-focus`).
- Prop `artefactTitle` → `artifactTitle`.
- Types: `FocusArtefactAction` → `ArtifactFocusAction`, `FocusArtefactActionClickDetail` → `ArtifactFocusActionClickDetail`, `FocusArtefactAriaProps` → `ArtifactFocusAriaProps`, `FocusArtefactLocales` → `ArtifactFocusLocales`, `FocusArtefactMenuAction` → `ArtifactFocusMenuAction`, `FocusArtefactResizeDetail` → `ArtifactFocusResizeDetail`, `FocusArtefactVersion` → `ArtifactFocusVersion`, `FocusArtefactWidth` → `ArtifactFocusWidth`.

**Differences from the kit**

- **Copy's confirmation is announced**: a click on Copy reads "Copied" (`locales.copiedAction`) once, through a polite live region. The kit only relabelled the button for 3 s, which screen readers do not announce.
- **A title cut by the header is a Tab stop**, between the resize handle and the version selector, and focusing it opens its tooltip with the whole title. The kit's title was never focusable.
- **The resize handle has `aria-controls`**, pointing at the artifact: its `id`, or a unique generated one when the app gives none. The kit's handle had none.
