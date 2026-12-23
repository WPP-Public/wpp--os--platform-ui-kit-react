/**
 * Every icon that takes a `direction` prop, keyed by component name: its values and its default,
 * written once. Each direction icon types its props from here (`WppIconWithDirectionProps<'WppIconChevron'>`)
 * and the shared direction tests iterate it, so an icon gets those tests by being listed.
 *
 * `test/WppIcons.test.tsx` checks it keeps every entry of the release.
 */
export declare const ICONS_WITH_DIRECTION: {
    readonly WppIconArrow: {
        readonly values: readonly ["up", "right", "down", "left"];
        readonly default: "right";
    };
    readonly WppIconAutofit: {
        readonly values: readonly ["up", "down"];
        readonly default: "up";
    };
    readonly WppIconBorder: {
        readonly values: readonly ["top", "right", "bottom", "left"];
        readonly default: "right";
    };
    readonly WppIconChevron: {
        readonly values: readonly ["up", "right", "down", "left"];
        readonly default: "right";
    };
    readonly WppIconDirections: {
        readonly values: readonly ["up", "right", "down", "left"];
        readonly default: "right";
    };
    readonly WppIconDoubleChevron: {
        readonly values: readonly ["up", "right", "down", "left"];
        readonly default: "right";
    };
    readonly WppIconFlip: {
        readonly values: readonly ["horizontal", "vertical"];
        readonly default: "vertical";
    };
    readonly WppIconHelp: {
        readonly values: readonly ["right", "down"];
        readonly default: "right";
    };
    readonly WppIconMaximise: {
        readonly values: readonly ["vertical"];
        readonly default: "vertical";
    };
    readonly WppIconMerge: {
        readonly values: readonly ["horizontal", "vertical"];
        readonly default: "horizontal";
    };
    readonly WppIconMinimise: {
        readonly values: readonly ["vertical"];
        readonly default: "vertical";
    };
    readonly WppIconMore: {
        readonly values: readonly ["vertical", "horizontal"];
        readonly default: "horizontal";
    };
    readonly WppIconObjectAlignment: {
        readonly values: readonly ["top", "right", "bottom", "left"];
        readonly default: "right";
    };
    readonly WppIconObjectAlignmentCenter: {
        readonly values: readonly ["horizontal", "vertical"];
        readonly default: "vertical";
    };
    readonly WppIconPadding: {
        readonly values: readonly ["top", "right", "bottom", "left"];
        readonly default: "right";
    };
    readonly WppIconResize: {
        readonly values: readonly ["horizontal", "vertical"];
        readonly default: "vertical";
    };
    readonly WppIconRotate: {
        readonly values: readonly ["right", "left"];
        readonly default: "right";
    };
    readonly WppIconScaleBottom: {
        readonly values: readonly ["right", "left"];
        readonly default: "right";
    };
    readonly WppIconSplit: {
        readonly values: readonly ["horizontal", "vertical"];
        readonly default: "horizontal";
    };
    readonly WppIconTableSortWrapper: {
        readonly values: readonly ["ascending", "descending", "none"];
        readonly default: "none";
    };
};
