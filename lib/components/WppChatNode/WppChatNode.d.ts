import type { WppChatNodeProps } from './types.js';
/**
 * WppChatNode - a chat on an AI canvas (a React Flow node): a header with the Service icon and its
 * title, the conversation in its body (messages added through the ref's `addMessage`, streamed in with
 * `appendChunk`, and the default slot), and the chat bar - the `+` button or menu, the message field,
 * the model selector (a 24 px logo opening the models and their Reasoning and Verbosity levels), the
 * microphone and the primary action: Send, Re-run or Stop. Size `sm` is the chat bar alone. The node's
 * connection handles go in the `handles` slot.
 *
 * Figma "[DS] Components 5.0": ChatNode (103944:9585). Size md (280 x 280 px) is a background/page node
 * - its header background/primary - with the chat bar a floating ChatInput card in its footer: one row
 * while idle (103944:9581), hovered (103944:9582) and processing (103944:9584); grown into a field card,
 * the field on top and the controls under it, while active (103944:9583, 108149:14674, 108149:14534).
 * Size sm (280 x 64 px) is the chat bar alone on background/primary (103987:10544 ... 119399:45982).
 * Selected or worked in, a border-width/sm border/brand stroke; processing (`isLoading`, or a sent message
 * waiting for its answer), a rotating halo round the node in place of Figma's still stroke
 * (docs/figma-decisions.md), and Stop - at both sizes (119399:45982; size `sm`'s is proposed, awaiting
 * a person's approval). The ChatInput's Tune button is a settings button. Not built: the model's name
 * and level beside the logo in the active states (the trigger is the logo alone). The error variants
 * (119057:3015, 119057:3083, 119399:46011, 119399:46040) are built with `WppBasicNode`'s error API
 * (`errorMessage`, `wppDismissError`). Its sockets are the app's handles, not drawn here. Messages,
 * the menus and Re-run Figma does not draw.
 *
 * API: `./types.ts`
 */
export declare const WppChatNode: import("react").ForwardRefExoticComponent<WppChatNodeProps & import("react").RefAttributes<HTMLWppChatNodeElement>>;
