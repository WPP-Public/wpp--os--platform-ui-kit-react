/**
 * The shape of the element a component's ref points to — the base every global
 * `HTMLWpp<Name>Element` interface extends (`docs/api/README.md` §2.4).
 *
 * A ref is an `HTMLElement` carrying every own prop as a property, every ref method, and
 * `componentOnReady()`. The props are **read-only** — in React the parent owns them, so assigning one through the element could never re-render the component
 * (`docs/api/README.md` §2.7).
 *
 * INTERNAL, like `WppBaseProps`: not re-exported from `src/types/index.ts`, because the release
 * exports no such type. Import it by path: `import type { WppElement } from '../../types/element'`.
 */
/** What every component element adds to `HTMLElement`, whatever its props and methods. */
interface WppElementBase extends HTMLElement {
    /** Resolves with the element itself (the element is ready once the ref is set). */
    componentOnReady(): Promise<this>;
}
/**
 * `Props`: the own props as the element exposes them — a prop with a default is a required
 * property, one without stays optional (`Components.<Name>`).
 * `Methods`: the component's ref methods, each returning a `Promise`.
 *
 * @example
 * declare global {
 *   interface HTMLWppMoreButtonElement extends WppElement<WppMoreButtonElementProps, WppMoreButtonMethods> {}
 * }
 */
export type WppElement<Props extends object, Methods extends object = object> = WppElementBase & Readonly<Props> & Methods;
export {};
