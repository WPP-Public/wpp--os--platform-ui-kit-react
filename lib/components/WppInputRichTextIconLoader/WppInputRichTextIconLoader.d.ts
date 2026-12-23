import type { WppInputRichTextIconLoaderProps } from './types.js';
/**
 * A hidden, sizeless element that holds nothing. It was made to render the editor's 26 toolbar icons
 * once, hidden, so their code was loaded before the toolbar needed it. Every icon the toolbar shows is
 * now a component the editor imports, so there is nothing to preload; the element is kept so apps that
 * render it keep working.
 */
export declare const WppInputRichTextIconLoader: import("react").ForwardRefExoticComponent<WppInputRichTextIconLoaderProps & import("react").RefAttributes<HTMLWppInputRichTextIconLoaderElement>>;
