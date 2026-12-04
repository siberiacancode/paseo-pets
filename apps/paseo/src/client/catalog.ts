import { createCatalog } from '@siberia-pets/core';

import { assetUri } from './assets';

export type { Species } from '@siberia-pets/core';
export const { catalog, byId } = createCatalog(assetUri);
