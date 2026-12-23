import type { TiptapRichtextLocales } from './types.js';
interface RichtextToolbarProps {
    /** The toolbar's groups, each its actions in order (`fontSize`: the size menu). */
    groups: string[][];
    texts: Required<TiptapRichtextLocales>;
    disabled: boolean;
    /** Which toggle actions are on where the selection is. */
    active: Record<string, boolean>;
    /** The actions with nothing to do now (Undo and Redo with no history). */
    unavailable: ReadonlySet<string>;
    /** The selection's font size, `''` for the text's own. */
    fontSize: string;
    /** An action activated: with `fromKeyboard`, focus stays on the toolbar. */
    onAction: (action: string, fromKeyboard: boolean) => void;
    onFontSize: (size: string) => void;
    /** The caret back in the text: a size chosen with the pointer, once the menu has closed. */
    onReturnToText: () => void;
}
/**
 * The editor's toolbar, drawn as Figma's Toolbar part: groups of
 * 24 px buttons, a divider between groups. A toolbar for assistive technology, named from `locales`:
 * one Tab stop, the arrow keys, Home and End moving between its buttons; each button named, and a
 * format's button saying whether the format is on (`aria-pressed`).
 */
export declare const RichtextToolbar: import("react").NamedExoticComponent<RichtextToolbarProps>;
export {};
