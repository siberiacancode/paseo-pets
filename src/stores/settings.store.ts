import { createStore } from '@siberiacancode/reactuse';
import { defaults, type Settings } from '../shared/preferences';
export const settingsStore=createStore<Settings>(()=>defaults);
