import { createStore } from '@siberiacancode/reactuse';

import type { Settings } from '../shared/preferences';

export const petsStore = createStore(() => ({ pets: [] as Settings['pets'] }));
