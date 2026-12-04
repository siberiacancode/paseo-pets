import type { PluginSidebarItemProps } from '@getpaseo/plugin/client';

import { createStore } from '@siberiacancode/reactuse';

export const themeStore = createStore(() => ({
  theme: null as PluginSidebarItemProps['theme'] | null
}));
