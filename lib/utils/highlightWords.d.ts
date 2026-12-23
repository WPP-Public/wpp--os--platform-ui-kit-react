/** One piece of the text: `match` when it is what the query found. */
export interface HighlightChunk {
    /** Stable within one result — a React key. */
    key: string;
    text: string;
    match: boolean;
}
export interface HighlightOptions {
    text: string;
    query: string;
    /** Shortens each unmatched piece to this many words beside its neighbours, with `...`. */
    clipBy?: number;
    /** The whole query as one phrase, instead of any of its words. */
    matchExactly?: boolean;
}
/**
 * Splits `text` into what `query` matches and what it does not — the search highlight
 * of list items and tree items, after the `highlight-words` package (1.2.2). This is the same
 * algorithm, its results identical but for `key`, which is the piece's index here instead of a
 * random id. `src/utils/test/highlightWords.test.ts` compares it with the latest release's on every case.
 *
 * Like the package, a match is told by testing each piece against the same global expression, so
 * a match right after another can come out unmarked (`'foxfox'`) — kept, as the release shows it.
 */
export declare function highlightWords({ text, query, clipBy, matchExactly }: HighlightOptions): HighlightChunk[];
