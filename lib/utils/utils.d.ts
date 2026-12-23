/**
 * The public utilities, exported from this library's entry (`docs/api/README.md` §5), under
 * stable names and signatures. `test/release/releaseValues.test.ts` runs each beside the release's and compares the results.
 *
 * Five concern custom elements, which this library does not register; each keeps its signature
 * and says what it does instead: `transformToVersionedTag`, `getTagSelector`, `isWppElement`,
 * `applyBodyStylesIfNeeded` and `hasShadowDom`. `getAriaProps` lives in `./getAriaProps`.
 */
/** `first`, then ` middle` and ` last` where given. */
export declare function format(first?: string, middle?: string, last?: string): string;
/** Whether `el` renders into a Shadow DOM — never one of this library's components. */
export declare const hasShadowDom: (el: HTMLElement) => boolean;
/**
 * Which slots `nodes` (a host's children) leave empty: `main` for the default slot, and one entry
 * per named slot `slotSelectors` gives (`{ start: '[slot="icon-start"]' }`). Whitespace text and
 * comments count as nothing; an element matching no selector, or any other node, fills `main`; a
 * `<slot>` matching one fills it only when something is assigned to it.
 */
export declare const getSlotEmptyStates: <T extends string>(nodes?: Node[] | NodeListOf<Node>, slotSelectors?: Record<T, string> | undefined) => Record<T | "main", boolean>;
/** `callback` run `timeout` ms after the last of a burst of calls, with that call's arguments. */
export declare const debounce: <T extends (...args: any[]) => ReturnType<T>>(callback: T, timeout: number) => (...args: Parameters<T>) => void;
/** A random version-4 UUID. */
export declare const uuidv4: () => string;
/** Whether the two sets hold the same items. */
export declare const areSetsEqual: <T = any>(a: Set<T>, b: Set<T>) => boolean;
/**
 * Whether `event` happened inside `containerEl` — its target, or any node on its composed path
 * (whose own target a Shadow DOM boundary may have retargeted) or that node's shadow host.
 */
export declare const isEventTargetContained: (containerEl: HTMLElement, event: Event) => boolean;
/** Whether `target` or one of its ancestors has an `id` containing `id`. */
export declare const hasParentWithId: (target: HTMLElement, id: string) => boolean;
/**
 * `value` cut to `maxLength` characters with an ellipsis (`…`) at the end — or, `evenly`, in the
 * middle, keeping both ends.
 */
export declare const truncate: (value: string | undefined, maxLength: number, evenly?: boolean) => string;
/** `fontFamily`, `font family` → `font-family`. */
export declare const toKebabCase: (str: string) => string;
/** Whether `val` is an object (arrays included), not `null`. */
export declare const isObject: (val: any) => boolean;
/** A copy of `initObj` with every leaf value mapped by `mapFunction`, at any depth. */
export declare const recursiveObjectMap: <T>(initObj: T, mapFunction: (a: string | number) => string | number) => T;
/** `initString` split around the first match of `initSearch`, case-insensitively. */
export declare const getHighlightData: (initString?: string, initSearch?: string) => {
    firstPart: string;
    highlight: string;
    secondPart: string;
};
/**
 * The tag a component has in the page. This library registers no tags (`docs/api/README.md`
 * §2.7), so the tag comes back as given.
 */
export declare const transformToVersionedTag: (tag: string) => string;
/**
 * A selector matching a component in the page. A component has no tag but its root's hook class, the tag's name
 * (`docs/api/README.md` §2.4), so the selector is that class: `.wpp-step`. A tag not a component's
 * (`div`) comes back as given.
 */
export declare const getTagSelector: (tag: string) => string;
/**
 * The nearest element matching `selector` from `base` up — across slots and Shadow DOM
 * boundaries; `null` at the document.
 */
export declare function closestElement(selector: string, base: Window | Document | Element): Element | null;
/**
 * Locks the page's scroll while a modal is open — `'add'` when one opens, `'remove'` when one
 * closes. Counts the open modals (`.wpp-modal`, `.wpp-side-modal`, `.wpp-full-screen-modal`
 * whose element's `open` is set, not `.wpp-overlay-hidden`): the first to open hides the body's
 * overflow and pads it by the scrollbar's width so nothing shifts; the last to close restores it.
 *
 * The body's own styles, which an app may have set, survive: the lock adds the scrollbar's width to
 * the body's padding instead of replacing it (and adds nothing without a scrollbar), and unlocking
 * puts back the body's own inline `overflow` and `padding-right` rather than writing `auto` and `0`
 * over them. It locks once any modal is open and unlocks once none is - not only when exactly one is
 * open - so two modals opening together lock it too. A body the app already holds at
 * `overflow: hidden` is left as it is, on lock and on unlock: the app owns that lock.
 */
export declare const applyBodyStylesIfNeeded: (action: "remove" | "add") => void;
/** When `shouldFocus`, focuses `el` on the next task — an input or textarea with its caret at the end. */
export declare const autoFocusElement: (shouldFocus: boolean, el?: HTMLInputElement | HTMLTextAreaElement | HTMLElement) => void;
type FormObjectType = Record<string, string | string[]>;
/** A form's fields as an object — a name sent several times as an array; files left out. */
export declare const form2object: (form: HTMLFormElement) => FormObjectType;
/** A popup's `[show, hide]` animation durations: one number for both, a pair as is, else the defaults. */
export declare const getDurationValues: (duration?: number | [number, number], componentDefaultValues?: [number, number]) => [number, number];
/** A dropdown's width: its trigger's (or `host`'s), in px, when wider than `dropdownWidth`; else `dropdownWidth`. */
export declare const selectDropdownWidth: (dropdownWidth: string, triggerEl: HTMLElement | null | undefined, host: HTMLElement) => string;
/** A flag the components share: whether focus has been moved yet. */
export declare function getHasFocused(): boolean;
export declare function setHasFocused(value: boolean): void;
/**
 * Where popups attach: an OS app's `#root` or `#app` container — events from the components are
 * not registered outside it — else `<body>`.
 */
export declare function getHighestContainerInDOM(): HTMLElement;
/**
 * Returns the height of the OS bar in pixels.
 * Queries for the first header child of the container with the `.wpp` class,
 * which is the standard structure of the OS bar in first-party applications.
 * Falls back to a default of 64px if the OS bar cannot be found.
 */
export declare function getOsBarOffsetHeight(): number;
/** A component's texts: its defaults, with the app's `locales` over them. */
export declare function mergeLocales<T>(defaults: T, overrides: Partial<T> | undefined): T;
/**
 * Returns true when `mime` matches one of the configured patterns.
 *
 * A pattern is either an exact type (`image/png`), a family wildcard (`image/…`) or the
 * match-everything pattern. An empty pattern list means unrestricted.
 *
 * A file the browser could not type matches nothing except the match-everything pattern, which
 * holds precisely because it asks nothing of the file - a screenshot saved without an extension
 * has no type to offer and is still a file. Every other pattern leaves the decision to the caller.
 *
 * Matching is case-insensitive on both sides: browsers are inconsistent about the casing they
 * report, and a file typed `IMAGE/PNG` is the same file as one typed `image/png`.
 */
export declare const isMimeAccepted: (mime: string, patterns: string[]) => boolean;
/**
 * Width the platform reserves in layout for a scrollbar, in px.
 *
 * Measured against `scrollbar-width: thin` + `scrollbar-gutter: stable`, which is what the modal
 * bodies declare. A scroll container's content box shrinks by this amount, so a declared
 * horizontal padding renders asymmetrically: the scrollbar side gains the gutter. Callers subtract
 * this value to keep the designed inset symmetric on every platform.
 *
 * Measured once from an offscreen probe and cached — it cannot change without a restart. 0 where
 * there is no layout (the server, jsdom).
 */
export declare const getScrollbarGutterWidth: () => number;
/**
 * Generate a DOM-unique id for content that is portaled into shared light DOM
 * (e.g. a tippy dropdown appended to `document.body`), so ids from different instances — or
 * library versions on one page — never collide there. `crypto.randomUUID` where available.
 */
export declare const uniquePortalId: (prefix: string) => string;
/**
 * Keyboard-activation handler for elements given `role="button"` (e.g. icons)
 * that have no native Enter/Space activation. Runs `handler` on Enter or Space
 * and prevents the default (page scroll on Space).
 */
export declare const activateOnEnterOrSpace: (handler: (event: KeyboardEvent) => void) => (event: KeyboardEvent) => void;
/**
 * Whether `element` is one of this library's components — its root, which carries the component's
 * props and `componentOnReady()` (`docs/api/README.md` §2.4).
 */
/**
 * The text of the elements an `aria-labelledby` list names (`'title note'`), looked up in the tree
 * that holds `host`, each with its white space collapsed, joined by a space; missing or empty ones
 * left out. It names a control from ids that may not resolve where the control is (in a shadow root);
 * in this library's DOM they resolve where they are, and it gives the same text.
 */
export declare const getLabelledbyText: (host: HTMLElement, labelledby?: string) => string;
export declare const isWppElement: (element: HTMLElement) => boolean;
export {};
