import type { WppAvatarProps } from './types.js';
/**
 * WppAvatar - a person, company or thing shown small: their picture, else the first letter of their
 * name on a colour, an icon, or a `+N` count of avatars a group hides.
 *
 * Figma: `Avatar User` (3764:13622, round), `Avatar Logo` (55957:42152, `variant: 'square'`) and
 * `Avatar Icon` (55957:42181, `icon`); Placeholder 1 to 10 are the ten colours a `color`-less avatar
 * picks from, Show more the `+N` count. Their Hover and Pressed states are `interactable`'s.
 *
 * The avatar itself is the control (`role="button"`, focusable through the group's
 * `index`), unless it has a tooltip: then its picture or initial's box, the tooltip's trigger, is - named
 * `User: <name>`, focusable through the same `index`, its focus showing the name. A presentational
 * avatar (inside another control) is no control either way; its tooltip still shows on hover.
 *
 * API: `./types.ts`
 */
export declare const WppAvatar: import("react").ForwardRefExoticComponent<WppAvatarProps & import("react").RefAttributes<HTMLWppAvatarElement>>;
