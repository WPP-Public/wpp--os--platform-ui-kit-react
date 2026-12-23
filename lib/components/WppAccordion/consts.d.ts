import type { TypographyType } from '../WppTypography/index.js';
import type { WppAccordionProps } from './types.js';
type AccordionSize = NonNullable<WppAccordionProps['size']>;
/** Every `size`, checked against the `size` type both ways - the story's options, the tests' loop. */
export declare const ACCORDION_SIZES: readonly ["sm", "md", "lg", "xl", "2xl"];
/**
 * The title's text style per size - the text style each Figma 5.0 variant binds to its `text` layer
 * (Accordion Next: sm 122250:7953, md 122250:7985, lg 122250:8017, xl 122250:8049, 2xl 122250:8081).
 */
export declare const HEADER_TYPOGRAPHY: Record<AccordionSize, TypographyType>;
export {};
