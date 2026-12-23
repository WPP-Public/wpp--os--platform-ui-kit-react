import type { Token } from 'marked';
/**
 * The `withMarkdown` message: `marked`'s inline lexer, read into the
 * three formats the inline message renders - `**bold**`, `*italic*` / `_italic_` and
 * `[label](url)`. Anything else stays its literal source text, so a message is never turned into
 * markup it did not ask for.
 */
/** `marked`'s inline lexer, once it has loaded. */
export type InlineLexer = (source: string) => Token[];
/** The message as the component renders it: plain text plus the three formats. */
export type InlineMessageNode = {
    type: 'text';
    text: string;
} | {
    type: 'strong';
    children: InlineMessageNode[];
} | {
    type: 'em';
    children: InlineMessageNode[];
} | {
    type: 'link';
    href: string;
    children: InlineMessageNode[];
};
/**
 * Loads `marked` the first time a message opts into markdown, so the many components that render an
 * inline message (every form field's validation line) never download the parser.
 *
 * GFM is off: bare URLs, `www.` hosts and e-mail addresses stay plain text; only an explicit
 * `[label](url)` becomes a link.
 */
export declare const loadInlineLexer: () => Promise<InlineLexer>;
/** The lexer if it has loaded already - a later message renders formatted from its first paint. */
export declare const loadedInlineLexer: () => InlineLexer | undefined;
/**
 * Whether `href` may be a link. `marked` passes any scheme through, so the href is resolved the way
 * the browser would (trimmed, tabs and newlines dropped, scheme lower-cased) before its scheme is
 * checked: `JavaScript:`, ` javascript:` and `java\tscript:` are all refused.
 */
export declare const isSafeHref: (href: string) => boolean;
/** The message's text without its formatting - the tooltip's and the screen reader's. */
export declare const toPlainText: (nodes: InlineMessageNode[]) => string;
export declare const containsLink: (nodes: InlineMessageNode[]) => boolean;
/** Maps `marked`'s inline tokens onto the message's nodes. */
export declare const toMessageNodes: (tokens?: Token[]) => InlineMessageNode[];
/** The message's nodes: `message` read as markdown when a lexer is given, else one text node. */
export declare const parseMessage: (message: string, lexer: InlineLexer | undefined) => InlineMessageNode[];
/** The first `limit` characters of the message's plain text, dropping the formatting past the cut. */
export declare const truncateNodes: (nodes: InlineMessageNode[], limit: number) => InlineMessageNode[];
