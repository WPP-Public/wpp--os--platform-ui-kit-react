import type { FlatTheme, Theme, ThemeContent } from '../types/theme.js';
/**
 * Creates flat theme object from theme object: every token of the `variant` (`light`, `dark`) as a CSS variable,
 * key paths mapped to names as they are (`color.foreground.primary` -> `--wpp-color-foreground-primary`), each
 * referring value (`'color.background.brand'`) resolved. A missing entry throws.
 */
export declare const createTheme: (json: Theme, variant?: keyof ThemeContent) => FlatTheme;
/** Resolve theme object with color values: a copy of the theme with every `color.…` reference replaced. */
export declare const resolveTheme: (initJson: Theme, variant?: keyof ThemeContent) => Theme;
/**
 * The AG Grid theme settings, in the theme's tokens (`docs/api/exceptions.md`, *AG Grid tables*): cells and
 * header background/primary, row lines border/tertiary, hover and selected the neutral state layer, text
 * foreground/primary and icons foreground/tertiary. No focus shadow: AG Grid draws it inset over the theme's own
 * rings (`ag-theme-wpp*.css`), which would double them.
 */
export declare const WppAgGridThemeConfig: {
    wrapperBorder: boolean;
    headerRowBorder: boolean;
    rowBorder: {
        style: string;
        width: number;
        color: string;
    };
    backgroundColor: string;
    headerBackgroundColor: string;
    textColor: string;
    iconColor: string;
    headerColumnBorderHeight: number;
    headerColumnBorder: {
        style: string;
        width: number;
        color: string;
    };
    headerColumnResizeHandleColor: string;
    headerColumnResizeHandleHeight: string;
    headerColumnResizeHandleWidth: number;
    headerCellHoverBackgroundColor: string;
    headerHeight: number;
    rowHeight: number;
    rowHoverColor: string;
    oddRowBackgroundColor: string;
    selectedRowBackgroundColor: string;
    focusShadow: string;
    rangeSelectionBorderColor: string;
    cellHorizontalPadding: number;
    fontFamily: string;
    fontSize: number;
};
