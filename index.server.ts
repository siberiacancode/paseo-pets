import type { PluginServerContext } from '@getpaseo/plugin/server';
import { preferences } from './shared/preferences';
export default function contribute(server:PluginServerContext){server.registerSettings(preferences);console.log("Paseo Pets v0.5.3 loaded");return ()=>{};}
