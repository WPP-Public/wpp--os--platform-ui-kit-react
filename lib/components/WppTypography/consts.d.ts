/**
 * The `type` and `tag` values, written down once — checked against the
 * types in `types.ts` both ways (`everyValueOf`); the story and tests iterate them.
 */
/** The theme's text styles, `{role}-{size}-{weight}`: every `type` value. */
export declare const TYPOGRAPHY_STYLES: readonly ["display-5xl-base", "display-4xl-base", "heading-3xl-base", "heading-2xl-base", "heading-xl-base", "body-lg-base", "body-lg-accent", "body-lg-strong", "body-md-base", "body-md-accent", "body-md-strong", "body-sm-base", "body-sm-accent", "body-sm-strong", "body-xs-base", "body-xs-accent", "body-xs-strong", "body-2xs-base"];
export declare const TYPOGRAPHY_TAGS: readonly ["span", "p", "h1", "h2", "h3", "h4", "h5", "h6"];
/** The CSS properties a typography style sets (besides `color`). */
export declare const TYPOGRAPHY_PROPERTIES: readonly ["font-weight", "font-size", "font-family", "line-height", "letter-spacing", "text-transform"];
