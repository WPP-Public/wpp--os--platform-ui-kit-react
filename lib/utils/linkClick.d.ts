/**
 * Whether a click on a link asks the browser to open it elsewhere - a new tab or window, or a download:
 * a modifier held (Ctrl, Cmd, Shift, Alt) or a button other than the main one. A navigation link that
 * routes in the page itself lets such a click through to the browser, as a router's link does.
 */
export declare function opensElsewhere(event: {
    button: number;
    ctrlKey: boolean;
    metaKey: boolean;
    shiftKey: boolean;
    altKey: boolean;
}): boolean;
