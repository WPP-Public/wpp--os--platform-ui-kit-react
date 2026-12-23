import type { ComponentType } from 'react';
import type { WppIconProps } from './types.js';
/** An icon component, as `IconByName` renders it. */
export type IconComponent = ComponentType<WppIconProps>;
/**
 * Every built icon by its tag name, each loaded on first use: what `IconByName` renders for a
 * prop that names an icon (`WppToast`'s `icon: { name: 'wpp-icon-user' }`). One static `import()`
 * per icon file, so a bundler puts each icon in a chunk of its own and an app ships only the icons
 * it shows - never a lookup over the barrel, which would ship them all.
 *
 * One line per icon the barrel (`index.ts`) exports, in its order; an icon batch adds its lines here
 * too. `test/WppIcons.test.tsx` checks the two match, both ways.
 */
export declare const ICON_LOADERS: Readonly<Record<string, () => Promise<IconComponent>>>;
