import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
/**
 * Props every component accepts in addition to its own API contract. Each component's
 * `Props` interface extends this instead of re-declaring them, so the pass-through surface
 * is declared once and cannot drift between components.
 *
 * INTERNAL: deliberately not re-exported from `src/types/index.ts` (and so not from the
 * package entry point), because the release has no such export.
 * Import it by path: `import type { WppBaseProps } from '../../types/baseProps'`.
 *
 * **Every standard HTML attribute and DOM event handler** (`React.HTMLAttributes`: `title`,
 * `tabIndex`, `role`, `slot`, `onClick`, `onKeyDown`, …, plus `data-*` and `aria-*`): every
 * component's props are its own props `& Omit<React.HTMLAttributes<HTMLWpp…Element>, 'style'>`
 * (`docs/api/README.md` §2.2). A component spreads `...rest` onto its neutral root, so they reach the DOM and handlers see events bubble up
 * from inside it. An own prop with the same name (`color`, `role`, `autoFocus`, `content`)
 * narrows the type and is consumed by the component instead.
 *
 * `Element` is the component's global `HTMLWpp<Name>Element`, so a handler's
 * `event.currentTarget` is typed as that element (`event.currentTarget.setFocus()`) — and it is: handlers sit on the root, which `useElementRef` makes that element.
 * Inside the component, spread the rest onto the root as `rootAttributes(rest)` (`src/utils/useElementRef.ts`).
 *
 * `dangerouslySetInnerHTML` is left out: every component renders its own content inside the
 * root, so React would throw (`docs/api/README.md` §2.7).
 *
 * `class` exists for backward compatibility: the wrappers accepted both `className` and a
 * literal `class` prop, and WPP's own examples use `class={styles.x}`. A native React
 * component must keep accepting both so existing call sites compile unchanged. When both
 * are given, `className` wins.
 */
export interface WppBaseProps<Element extends HTMLElement = HTMLElement> extends Omit<HTMLAttributes<Element>, 'dangerouslySetInnerHTML'> {
    /** Forwarded to the root element. */
    id?: string;
    /** Standard React class name, merged after the component's own classes. */
    className?: string;
    /** Alias of `className`; `className` wins if both are set. */
    class?: string;
    /**
     * Inline styles, merged after the component's own inline styles. Typed as `React.CSSProperties`
     * on purpose (`docs/api/README.md` §2.7).
     */
    style?: CSSProperties;
    /** Default slot content. */
    children?: ReactNode;
}
