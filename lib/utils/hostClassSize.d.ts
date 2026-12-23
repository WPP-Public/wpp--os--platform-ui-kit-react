/**
 * Sizes use Figma's names (`docs/api/README.md` §2.7): `sm`, `md`, `lg`. Host classes (classes apps
 * and our own CSS select on) name them `s`, `m`, `l`; every other size (`xs`, `xl`, `2xl` …) is the
 * same in both.
 */
declare const HOST_CLASS_NAMES: {
    readonly sm: "s";
    readonly md: "m";
    readonly lg: "l";
};
type HostClassName<T extends string> = T extends keyof typeof HOST_CLASS_NAMES ? (typeof HOST_CLASS_NAMES)[T] : T;
/** A size's name in host classes (`wpp-size-s` for `sm`). */
export declare function hostClassSize<T extends string>(size: T): HostClassName<T>;
export {};
