/**
 * What an accordion shares with the components slotted into it (`component-conventions`,
 * *Related components*). `WppTag` in the `tags` slot reads it from this context, the accordion's `disabled` winning over its own prop.
 */
export interface WppAccordionContextValue {
    /** The accordion's `disabled`: its tag is disabled with it. */
    disabled: boolean;
}
/** `undefined` outside an accordion. */
export declare const WppAccordionContext: import("react").Context<WppAccordionContextValue | undefined>;
