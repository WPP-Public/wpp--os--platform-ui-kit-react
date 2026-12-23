export declare type FlatTheme = Record<string, string>;
export declare type ThemeSettings = {
    fontUrl: string | string[];
};
/** A theme's `content` entries: its Light and Dark variants, each in the theme's token structure. */
export declare type ThemeContent = {
    light: ThemeStyles;
    dark: ThemeStyles;
};
/** A group of tokens: nested keys ending in CSS values. A `default` key adds nothing to the variable name. */
export declare type ThemeTokenGroup = {
    [key: string]: string | ThemeTokenGroup;
};
/** The two font slots of a theme. Theme Builder picks a font for each. */
export declare type ThemeFontSlot = 'primary' | 'secondary';
/** The roles of the typography styles (`display-5xl-base`, `heading-3xl-base`, `body-sm-accent`, …). */
export declare type ThemeTypographyRole = 'display' | 'heading' | 'body';
/**
 * The font families, in two levels: the font of each slot (`primary` -> `--wpp-font-family-primary`; a list is a
 * font stack), and the slot each typography role uses (`heading: 'secondary'` ->
 * `--wpp-font-family-heading: var(--wpp-font-family-secondary)`).
 */
export declare type ThemeFontFamily = Partial<Record<ThemeFontSlot, string | string[]>> & Partial<Record<ThemeTypographyRole, ThemeFontSlot>>;
/**
 * A theme entry. Key paths become variable names as they are: `color.foreground.primary` ->
 * `--wpp-color-foreground-primary`, `fontWeight.body.accent` -> `--wpp-font-weight-body-accent`.
 */
export declare type ThemeStyles = {
    color?: {
        foreground?: ThemeTokenGroup;
        background?: ThemeTokenGroup;
        border?: ThemeTokenGroup;
        shadow?: ThemeTokenGroup;
        dataviz?: ThemeTokenGroup;
    };
    size?: ThemeTokenGroup;
    padding?: ThemeTokenGroup;
    gap?: ThemeTokenGroup;
    radius?: ThemeTokenGroup;
    borderWidth?: ThemeTokenGroup;
    width?: ThemeTokenGroup;
    shadow?: ThemeTokenGroup;
    focus?: ThemeTokenGroup;
    opacity?: ThemeTokenGroup;
    fontFamily?: ThemeFontFamily;
    fontWeight?: ThemeTokenGroup;
    fontSize?: ThemeTokenGroup;
    lineHeight?: ThemeTokenGroup;
    letterSpacing?: ThemeTokenGroup;
};
export interface Theme {
    version: number;
    settings: ThemeSettings;
    content: Partial<ThemeContent>;
}
