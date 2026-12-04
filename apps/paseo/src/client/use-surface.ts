import type {PluginSidebarItemProps} from '@getpaseo/plugin/client';

import {  useSettings } from '@getpaseo/plugin/client';
import { useEffect } from 'react';

import type {Settings} from '../shared/preferences';

import { preferences  } from '../shared/preferences';
import { petsStore } from '../stores/pets.store';
import { settingsStore } from '../stores/settings.store';
import { themeStore } from '../stores/theme.store';

export function useSurface(theme: PluginSidebarItemProps['theme']) {
  const doc = useSettings(preferences);
  useEffect(() => {
    themeStore.set({ theme });
  }, [theme]);
  useEffect(() => {
    if (doc.status === 'ready') {
      settingsStore.set(doc.values);
      petsStore.set({ pets: doc.values.pets });
    }
  }, [doc.status, doc.status === 'ready' ? doc.revision : null]);
  const update = async (patch: Partial<Settings>) => {
    if (doc.status !== 'ready' || doc.saving) return false;
    return doc.save({ ...doc.values, ...patch }, doc.revision);
  };
  return { doc, update, ready: doc.status === 'ready' && !doc.saving };
}
