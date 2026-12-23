/**
 * A component's enum values as a readonly tuple, for its story's `options` and its tests' loops
 * (`component-conventions` §4) — checked against the prop's type both ways: a value the
 * type lacks fails to compile, and so does a value of the type the tuple leaves out (it names it,
 * `{ missing: 'l' }`), so a type change that adds one cannot go untested.
 *
 * @example
 * export const MORE_BUTTON_SIZES = everyValueOf<NonNullable<WppMoreButtonProps['size']>>()(['m', 's'])
 */
export declare const everyValueOf: <T extends string | number | boolean>() => <const Values extends readonly T[]>(values: Values & ([Exclude<T, Values[number]>] extends [never] ? unknown : {
    missing: Exclude<T, Values[number]>;
})) => Values;
