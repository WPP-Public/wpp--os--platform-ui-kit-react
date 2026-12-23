import type { Editor } from '@tiptap/core';
/**
 * The toolbar's actions: what each does, when it shows
 * as on, and the groups `modules` lays them out in.
 */
/** The toolbar's groups when `modules` names none, in order. */
export declare const DEFAULT_TOOLBAR_CONTAINER: string[];
/**
 * The actions that turn a format on and off, so a button tells whether it is on (`aria-pressed`)
 * - the 15 whose active state is tracked.
 */
export declare const TOGGLE_ACTIONS: Set<string>;
/** The file each upload button asks the app for. */
export declare const UPLOAD_ACTIONS: Set<string>;
/** `modules`'s toolbar: its groups, each a list of action names (`fontSize` the size menu). */
export declare function parseToolbar(modules: string | undefined): string[][];
/**
 * Whether `action` is on where the selection is. With no alignment set, text is aligned to the side
 * it starts on: left on in left-to-right text, and right in right-to-left text.
 */
export declare function isActionActive(editor: Editor, action: string, rtl?: boolean): boolean;
/** Whether `action` can do anything now: undo and redo with nothing to undo or redo cannot (Figma's Disabled). */
export declare function isActionAvailable(editor: Editor, action: string): boolean;
/**
 * Runs `action` on the selection, the editor focused - or, with `focus: false` (a toolbar button
 * from the keyboard), focus left where it is.
 */
export declare function runAction(editor: Editor, action: string, { focus }?: {
    focus?: boolean | undefined;
}): void;
/** The font sizes of the size menu: `''` is the text's own size, S. */
export declare const FONT_SIZES: ReadonlyArray<{
    value: string;
    label: string;
}>;
/** The size where the selection is: `''` for the text's own. */
export declare const activeFontSize: (editor: Editor) => string;
