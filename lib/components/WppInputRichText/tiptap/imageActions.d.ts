import { Extension } from '@tiptap/core';
/**
 * The image controls: an image clicked - or selected
 * as a whole, from the keyboard too - gets a frame with four corner handles that resize it, keeping
 * its proportions, and a small bar that floats it left, centres it, floats it right or deletes it.
 * The frame is drawn over the image, in the editor's container, and goes as soon as the user types.
 */
export interface ImageActionsLabels {
    alignLeft: string;
    alignCenter: string;
    alignRight: string;
    delete: string;
}
export interface ImageActionsOptions {
    /** The bar's buttons' names, read each time the frame opens (the editor's `locales`). */
    labels: () => ImageActionsLabels;
}
interface Overlay {
    image: HTMLImageElement;
    overlay: HTMLDivElement;
}
export declare const TiptapImageActions: Extension<ImageActionsOptions, {
    active: Overlay | null;
}>;
export {};
