import type { WppIconProps } from './types.js';
export interface IconByNameProps extends WppIconProps {
    /** The icon's tag name, as a prop names it: `wpp-icon-user`. */
    name: string;
}
/**
 * The icon a prop names by its tag (`WppToast`'s `icon: { name: 'wpp-icon-user' }`), loaded on
 * first use from `ICON_LOADERS`, so an app ships only the icons it shows. Internal: our components
 * render it where a prop names an icon; apps import icons themselves.
 *
 * Until the icon has loaded, an empty box of its size keeps the layout still. A name with no icon
 * here renders nothing, and is reported in development.
 */
export declare function IconByName({ name, ...props }: IconByNameProps): import("react").JSX.Element | null;
