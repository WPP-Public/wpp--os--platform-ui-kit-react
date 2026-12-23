import type { WppAvatarGroupProps } from './types.js';
/**
 * WppAvatarGroup - a row of overlapping avatars; those beyond `maxAvatarsToDisplay` fold into a `+N`
 * avatar that opens a menu listing them.
 *
 * Figma: `Avatar Group` (15394:9710) - Size (XS, S) x Type (User: round, Logo: `variant: 'square'`)
 * x Avatars x + More. Each avatar is a `WppAvatar`; the `+N` one is a `WppDropdownMenu` trigger whose
 * menu holds a `WppListItem` per hidden avatar.
 *
 * API: `./types.ts`
 */
export declare const WppAvatarGroup: import("react").ForwardRefExoticComponent<WppAvatarGroupProps & import("react").RefAttributes<HTMLWppAvatarGroupElement>>;
