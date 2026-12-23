import type { ReactNode } from 'react';
/**
 * An item's `slots`: React elements as they are; `{ type, props }` objects as the element they
 * name - a plain tag, an icon by its tag, or one of `SLOT_COMPONENTS`, with the objects in its
 * `children` nested inside it - any other `wpp-` tag left out.
 */
export declare function renderItemSlots(slots: unknown[], hasLabel: boolean): ReactNode[];
