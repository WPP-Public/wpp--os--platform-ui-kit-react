# WppArtifactCanvas: migrating from the kit

Part of the [migration guide](../README.md): read its §1–§5 first; this page is §6 for `WppArtifactCanvas` alone.

Kit and now: `WppArtefact` / `wpp-artefact` → `WppArtifactCanvas` / `wpp-artifact-canvas`

**To do**

- Rename `WppArtefact` → `WppArtifactCanvas` (and `HTMLWppArtefactElement` → `HTMLWppArtifactCanvasElement`, `WppArtefactCustomEvent` → `WppArtifactCanvasCustomEvent`, `JSX.WppArtefact` / `Components.WppArtefact`, root class `.wpp-artefact` → `.wpp-artifact-canvas`).
- Prop `artefactTitle` → `artifactTitle`.
- `size` values: `s` → `sm`, `m` → `md`, `l` → `lg`.
- Types: `ArtefactAction` → `ArtifactCanvasAction`, `ArtefactAriaProps` → `ArtifactCanvasAriaProps`, `ArtefactLocales` → `ArtifactCanvasLocales`, `ArtefactSize` → `ArtifactCanvasSize`.
- Only if the app deep-imported the kit's `consts` module: `MAXIMUM_ARTEFACT_HEIGHT` → `MAXIMUM_ARTIFACT_CANVAS_HEIGHT`.

**Differences from the kit**

- **A scrolling body is a Tab stop**: once the body scrolls (the artifact at its 1200 px), it takes focus, so the arrow keys and Page Up / Page Down scroll it, and it is a `region` named by `artifactTitle`. The kit's body could only be scrolled with a pointer.
- **A title cut by the header is a Tab stop**: while it is cut, it is the artifact's first Tab stop, and focusing it opens its tooltip with the whole title; a title that fits is not focusable. The kit's title was never focusable.
- **The more-actions menu is named by its trigger** (`ariaProps.label`, default "Open node actions"), and each item is a plain `menuitem`. The kit's menu had no name, and each item held a list and a list item.
