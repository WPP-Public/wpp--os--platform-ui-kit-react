/**
 * Deep equality of plain values - lodash's `isEqual`, for what components need: telling a changed
 * `config` from the same one passed again (lodash is not a dependency here, `docs/api/README.md`,
 * section 1). Plain objects and arrays are compared key by key; anything else (a function, an
 * element, a class instance) only by identity.
 */
export declare function isEqual(a: unknown, b: unknown): boolean;
