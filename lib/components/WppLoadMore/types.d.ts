/**
 * The public types of `wpp-load-more` — its props, events and element: the component's API, and what devs
 * and agents read first (`read-documentation-files` A). A change to a released name, type or default
 * is recorded in `test/release/changes.ts` (`component-conventions` §3).
 */
import type { AriaProps } from '../../types/index.js';
import type { WppBaseProps } from '../../types/baseProps.js';
import type { WppElement } from '../../types/element.js';
import type { Components } from '../../types/namespaces.js';
export interface LoadMoreChangeEventDetail {
    newItemsLoaded: number;
    incrementBy: number;
}
export interface LoadMoreLocales {
    /**
     * Text of the load more button.
     */
    loadMore: string;
    /**
     * Progress text shown with the progress bar, e.g. "30 of 100 items". It also names the progress bar and is
     * announced politely when more items load.
     */
    itemsProgress: (loaded: number, total: number) => string;
}
/** The props of `wpp-load-more`, all optional — published as `JSX.WppLoadMore`. */
interface WppLoadMoreOwnProps {
    /**
     * ARIA attributes for the "Load more" button only, not the root - each key becomes its `aria-*`
     * attribute. The button is already named by its text; add `controls` to point at the list it extends.
     */
    ariaProps?: AriaProps;
    /**
     * Disables the button: it ignores clicks and keys and is drawn as a disabled secondary button.
     * The button is disabled anyway, whatever this prop, once `itemsLoaded` reaches `totalItems`.
     */
    disabled?: boolean;
    /**
     * How many more items one click asks for: the event's `detail.newItemsLoaded` is `itemsLoaded`
     * plus this, capped at `totalItems`. Changes nothing drawn.
     */
    incrementBy?: number;
    /**
     * How many items are loaded: the first number of the progress text and the filled share of the
     * bar (both kept between 0 and `totalItems`). At `totalItems` or more the button is disabled. The
     * component never changes it: set it from `onWppClickLoadMore`.
     */
    itemsLoaded?: number;
    /**
     * Shows a spinner in the button in place of its label and disables it while the next items load.
     * Ignored while the button is disabled. After a keyboard press, focus returns to the button once
     * it turns off.
     */
    loading?: boolean;
    /**
     * The texts, for translation: the button's (`loadMore`, default "Load more") and the progress
     * text's (`itemsProgress(loaded, total)`, default "30 of 100 items"), which also names the bar.
     */
    locales?: Partial<LoadMoreLocales>;
    /**
     * Emitted when the enabled button is clicked, or pressed with Enter or Space; it bubbles. Its
     * `detail` is `{ newItemsLoaded, incrementBy }`.
     */
    onWppClickLoadMore?: (event: WppLoadMoreCustomEvent<LoadMoreChangeEventDetail>) => void;
    /**
     * Shows, above the button, the progress text (`N of M items`) and a 200 px progress bar that it
     * labels. Screen readers announce the text when it changes, as more items load.
     */
    showProgressBar?: boolean;
    /**
     * The total number of items: the second number of the progress text (0 when negative), and the
     * count at which the button is disabled.
     */
    totalItems?: number;
}
/**
 * The component's props: its own props (`JSX.WppLoadMore`) plus every HTML attribute and DOM event
 * handler (`WppBaseProps`; an own prop of the same name wins).
 */
export interface WppLoadMoreProps extends WppLoadMoreOwnProps, Omit<WppBaseProps<HTMLWppLoadMoreElement>, keyof WppLoadMoreOwnProps> {
}
/** The own props as the element exposes them (`Components.WppLoadMore`). */
interface WppLoadMoreElementProps {
    /**
     * Aria properties that will be applied on the button only.
     */
    ariaProps: AriaProps;
    /**
     * Determines whether the component is disabled.
     */
    disabled: boolean;
    /**
     * Defines the amount by which to increment the itemsLoaded when the button is clicked.
     */
    incrementBy: number;
    /**
     * The number of items that have been loaded.
     */
    itemsLoaded: number;
    /**
     * Determines whether the component is in a loading state.
     */
    loading: boolean;
    /**
     * Localised strings for the button text and the progress text.
     */
    locales: Partial<LoadMoreLocales>;
    /**
     * Determines whether to show the progress bar.
     */
    showProgressBar: boolean;
    /**
     * The total number of items.
     */
    totalItems: number;
}
/** The component's ref methods. */
interface WppLoadMoreMethods {
    /**
     * Method that sets focus on the load button.
     */
    setFocus(): Promise<void>;
}
/** The event an `onWpp*` prop of `WppLoadMore` receives: its `detail`, dispatched on the element. */
export interface WppLoadMoreCustomEvent<T> extends CustomEvent<T> {
    detail: T;
    target: HTMLWppLoadMoreElement;
}
declare module '../../types/namespaces.js' {
    namespace JSX {
        /** The props of `WppLoadMore` (`JSX.WppLoadMore`, `docs/api/README.md` §1). */
        interface WppLoadMore extends WppLoadMoreOwnProps {
        }
    }
    namespace Components {
        /** What the element has (`Components.WppLoadMore`); `HTMLWppLoadMoreElement` extends it. */
        interface WppLoadMore extends Readonly<WppLoadMoreElementProps>, WppLoadMoreMethods {
        }
    }
}
declare global {
    /** What a `WppLoadMore` ref points to: its root element (`docs/api/README.md` §2.4). */
    interface HTMLWppLoadMoreElement extends WppElement<Components.WppLoadMore> {
    }
}
export {};
