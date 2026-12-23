import type { WppToggleProps } from './types.js';
/**
 * WppToggle - a switch that turns a setting on or off at once, with an optional label to its right.
 *
 * The native `<input type="checkbox" role="switch">` lies over the drawn track, transparent, so a
 * click on the track is a click on the input and a click on the label text reaches it through the
 * `<label for>`: the browser toggles it, and `onChange` turns that into the state change and
 * `wppChange`. In controlled mode it changes nothing, React putting the input back to `checked`, and
 * emits the state asked for, which its app sets. Enter and Space toggle it as a click does - once
 * while held: the key's repeats are ignored, so a held key cannot flip it back and forth. A disabled switch stays in the accessibility tree,
 * announced as disabled.
 *
 * API: `./types.ts`
 */
export declare const WppToggle: import("react").ForwardRefExoticComponent<WppToggleProps & import("react").RefAttributes<HTMLWppToggleElement>>;
