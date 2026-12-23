/**
 * The library's two type namespaces, exported from the package entry
 * (`export { Components, JSX }`, `docs/api/README.md` §1):
 *
 * - `JSX.Wpp<Name>` — the props you pass: every own prop and `onWpp*` event, all optional.
 * - `Components.Wpp<Name>` — what the element has: the own props (a prop with a default
 *   always set) and the ref methods. `HTMLWpp<Name>Element` extends it (§2.4).
 *
 * Both are empty here. Each component adds its own entries from its `types.ts`, through module
 * augmentation (`declare module '../../types/namespaces' { namespace JSX { … } }`), so a
 * component's types live in its own folder and no build edits a shared file
 * (`component-conventions` §3). Types only — nothing here exists at runtime.
 */
export declare namespace Components { }
export declare namespace JSX { }
