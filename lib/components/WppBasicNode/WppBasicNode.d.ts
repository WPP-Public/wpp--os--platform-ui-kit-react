import type { WppBasicNodeProps } from './types.js';
/**
 * WppBasicNode - a step on an AI canvas (a React Flow node): a header with the Service icon and its
 * title, the step's settings in its body (the `body` slot), and a footer with a "+" menu (Upload and
 * the app's `actions`), Settings and, once the node is selected, running or ran, its primary action:
 * Run, Stop or Re-run. The node's connection handles go in the `handles` slot.
 *
 * Figma: BasicNode ([DS] Components Next, 103833:4825), 280 x 280 px - default (103833:4824: background/primary,
 * radius/lg, shadow/sm, a border/tertiary stroke), hover (103833:4823: shadow/md), active (103833:4822,
 * `isSelected`: a border/brand stroke, Run disabled while the body is empty), filled-active (109563:4359: Run
 * enabled), active-repeat (110516:2325, `isReRun`: Re-run), running (103833:4821, `isLoading`: Stop, a
 * primary icon-only ActionButton, and a rotating halo round the node, docs/figma-decisions.md), error and
 * error-active (115129:2712, 115753:2794, `errorMessage`: a border/negative stroke, the error icon in the
 * header, the message at the top of the body). Its sockets are the app's handles, not drawn here.
 *
 * API: `./types.ts`
 */
export declare const WppBasicNode: import("react").ForwardRefExoticComponent<WppBasicNodeProps & import("react").RefAttributes<HTMLWppBasicNodeElement>>;
