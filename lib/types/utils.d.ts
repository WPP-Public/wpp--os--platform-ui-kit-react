/**
 * A helper components' types files use (`WppInputRichText`'s
 * `DebugLevels = ValuesOf<typeof debugLevels>`). INTERNAL, like `WppBaseProps`: the release does not
 * export it, so it is not re-exported from `src/types/index.ts`. Import it by path:
 * `import type { ValuesOf } from '../../types/utils'`.
 */
export type ValuesOf<T> = T[keyof T];
