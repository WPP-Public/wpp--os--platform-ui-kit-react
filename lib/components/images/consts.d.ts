/**
 * The constants of the empty-state images (`docs/api/images.md`), each released one checked against
 * the release (`test/release/`).
 */
import type { EmptyStateName } from './types.js';
/** Rendered size, in px, when neither `width` nor `height` is given. */
export declare const EMPTY_STATE_DEFAULT_SIZE = 160;
/**
 * The colour the animation data writes for shapes the renderer never paints (track-matte stencils, fills
 * held at zero opacity): they have no theme colour, and resolve to opaque black.
 */
export declare const UNPAINTED_COLOR_MARKER = "@stencil";
/**
 * The frame each image plays up to and then holds for good, and the frame reduced motion shows.
 * The animations are authored as seamless loops that wind back down to a near-empty start, so
 * playing one to its end would leave it blank: each stops where its motion comes to rest.
 */
export declare const EMPTY_STATE_REST_FRAMES: Record<EmptyStateName, number>;
/**
 * The gallery of images (`imageList`): its groups, and each image's name (its tag less
 * `wpp-empty-`) and label, in gallery order. The story and the docs page read it.
 */
export declare const imageList: {
    readonly groups: readonly [{
        readonly title: "Empty States";
        readonly images: readonly [{
            readonly name: "notifications";
            readonly label: "Notifications";
        }, {
            readonly name: "folder";
            readonly label: "Folder";
        }, {
            readonly name: "table";
            readonly label: "Table";
        }, {
            readonly name: "cards";
            readonly label: "Cards";
        }, {
            readonly name: "content";
            readonly label: "Content";
        }, {
            readonly name: "dataViz";
            readonly label: "DataViz";
        }, {
            readonly name: "downtime";
            readonly label: "Downtime";
        }, {
            readonly name: "nothing-found";
            readonly label: "Nothing Found";
        }, {
            readonly name: "404";
            readonly label: "404";
        }, {
            readonly name: "error";
            readonly label: "Error";
        }, {
            readonly name: "no-connection";
            readonly label: "No Connection";
        }, {
            readonly name: "no-access";
            readonly label: "No Access";
        }];
    }];
};
