/**
 * Lets `style` objects set CSS custom properties, e.g.
 * `style={{ '--typography-color': color }}`, without a cast. React's `CSSProperties` only
 * knows standard properties, so a `--*` key is otherwise a type error.
 *
 * Part of the public types (`docs/api/README.md` §2.7: a component's `style` takes any `--*`
 * property), so a module the entry imports (`src/index.ts`) — not an ambient `.d.ts`, which the
 * library build would leave out — and its declarations ship with the package.
 *
 * It must stay a module (the `export` below) so the `declare module 'react'` block *extends*
 * React's types instead of replacing them — which is also why it is not in `global.d.ts`, whose
 * `*.module.scss` declarations need that file to stay a script.
 */
export {};
declare module 'react' {
    interface CSSProperties {
        [property: `--${string}`]: string | number | undefined;
    }
}
