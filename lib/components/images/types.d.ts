/**
 * Types shared by the empty-state images (`docs/api/images.md`). Internal: none of them is exported
 * from `src/index.ts`.
 */
/** The twelve empty-state images, by tag. */
export type EmptyStateName = 'wpp-empty-404' | 'wpp-empty-cards' | 'wpp-empty-content' | 'wpp-empty-dataviz' | 'wpp-empty-downtime' | 'wpp-empty-error' | 'wpp-empty-folder' | 'wpp-empty-no-access' | 'wpp-empty-no-connection' | 'wpp-empty-nothing-found' | 'wpp-empty-notifications' | 'wpp-empty-table';
/** Name of a theme custom property, e.g. `--wpp-color-dataviz-seq-brand-20`. */
export type ThemeColorToken = `--wpp-${string}`;
/**
 * Bodymovin animation data. Loose on purpose: it is only handed to lottie-web, and the
 * one field read here is a fill's or stroke's colour, stored as a token name rather than numbers.
 */
export interface AnimationData {
    v: string;
    fr: number;
    ip: number;
    op: number;
    w: number;
    h: number;
    assets?: unknown[];
    layers?: unknown[];
    [key: string]: unknown;
}
/** One image's animation: Lottie data, its colours theme tokens (`docs/api/images.md`). */
export interface EmptyStateAnimation {
    /**
     * The token that colours the blurred shadow, for the four images that have one: the shadow ships as
     * an alpha-only mask, so its colour comes from here.
     */
    shadowColorToken: ThemeColorToken | null;
    /** The tokens the artwork paints with. */
    tokens: ThemeColorToken[];
    data: AnimationData;
}
