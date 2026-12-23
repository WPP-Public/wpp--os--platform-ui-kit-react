import type { ListValue } from '../WppListItem/types.js';
import type { ListItemInterface } from '../WppSelect/types.js';
import type { GetItemKeyType } from './types.js';
/**
 * Whether `item` is among the selected `value`s: by `getItemKey` where both
 * have a key, else by deep equality.
 */
export declare function isSelected(value: ListValue[] | undefined, item: unknown, getItemKey?: GetItemKeyType): boolean;
/** The options for the selected `value`s, in the order they were selected. */
export declare function selectedOptionsByOrder(options: ListItemInterface[] | undefined, value: ListValue[] | undefined, getItemKey?: GetItemKeyType): ListItemInterface[];
