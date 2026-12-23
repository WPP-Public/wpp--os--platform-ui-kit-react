import type { TiptapRichtextLocales } from './types.js';
export interface LinkPromptState {
    /** `edit`: an address to type; `view`: the link the caret is in, to open, edit or remove. */
    mode: 'edit' | 'view';
    /** The text the link is on. */
    range: {
        from: number;
        to: number;
    };
    /** The link's address (view), and the address being typed (edit). */
    href: string;
    draft: string;
    /** Where the box is, from the field's top left corner: under the selection, or over it (`flip`). */
    position: {
        top: number;
        left: number;
        flip: boolean;
    };
    /** The toolbar control the keyboard opened it from, which Escape gives focus back to; else the text. */
    returnFocus?: HTMLElement | null;
}
interface RichtextLinkPromptProps {
    state: LinkPromptState;
    texts: Required<TiptapRichtextLocales>;
    onDraft: (draft: string) => void;
    onEdit: () => void;
    onSave: () => void;
    onDelete: () => void;
    /** Closes the box; with `refocus`, focus goes back where it came from (`returnFocus`, else the text). */
    onClose: (refocus: boolean) => void;
}
/**
 * The link box, under the selection in the field: in edit mode, "Enter link:",
 * the address and Save; in view mode, "Visit URL:", the link, Edit and Delete. Its texts come from
 * `locales` and are real text, its field named (not only by its "https://" placeholder). Opening it in edit mode puts
 * focus in its field; Escape anywhere in it closes it, focus going back where it came from - the Link
 * button the keyboard pressed, or the caret in the text after Mod+K; a press outside it closes it.
 */
export declare function RichtextLinkPrompt({ state, texts, onDraft, onEdit, onSave, onDelete, onClose }: RichtextLinkPromptProps): import("react").JSX.Element;
export {};
