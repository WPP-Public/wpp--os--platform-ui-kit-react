import type { DropdownConfig } from '../../types/index.js';
import type { LabelLocales } from './types.js';
/** Every `typography`, checked against the type both ways - the story's options, the tests' loop. */
export declare const LABEL_TYPOGRAPHIES: readonly ["body-sm-strong", "body-sm-base"];
/**
 * The `tooltipConfig` default: a fixed popup, so the tooltip of a label in a
 * scrolling container is not clipped by it.
 */
export declare const DEFAULT_TOOLTIP_CONFIG: DropdownConfig;
/**
 * The default texts, merged under `config.locales`: "(Optional)" and the info icon's name (`showInfo`).
 */
export declare const LABEL_LOCALES_DEFAULTS: Required<LabelLocales>;
