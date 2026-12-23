/**
 * This library's version, as the build that made it saw it. Several versions can share one page
 * (`docs/api/README.md` §1): a popup's root names it (`VERSION_ATTRIBUTE`), and only the same
 * version's `global.css`, scoped by the build (`versionedStyles.ts`), styles it. Unbuilt (Jest), it
 * is `dev`.
 */
export declare const LIBRARY_VERSION: string;
/** The attribute naming that version, which `versionedStyles.ts`'s `VERSION_ATTRIBUTE` scopes to. */
export declare const VERSION_ATTRIBUTE = "data-wpp-version";
