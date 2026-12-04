// The frame API Orca defines as window.orca before any plugin code runs (docs/reference/plugin-authoring.md, "Frames").
export interface OrcaSubscription {
  dispose: () => void;
}
export interface OrcaFrame {
  api: { major: number; minor: number };
  host: {
    call: <T = unknown>(
      method: string,
      params?: unknown,
      options?: { signal?: AbortSignal }
    ) => Promise<T>;
    has: (method: string) => boolean;
  };
  locale?: string;
  on: (event: string, handler: (payload: never) => void) => OrcaSubscription;
}

declare global {
  interface Window {
    orca?: OrcaFrame;
  }
}

export const orca: OrcaFrame | undefined = typeof window === 'undefined' ? undefined : window.orca;

/** Calls a host method when this Orca offers it; null when it does not or the call fails. */
export async function call<T>(method: string, params: unknown = {}): Promise<T | null> {
  if (!orca?.host.has(method)) return null;
  try {
    return await orca.host.call<T>(method, params);
  } catch {
    return null;
  }
}

/** Subscribes to an Orca event; does nothing outside Orca. */
export function on<T>(event: string, handler: (payload: T) => void): () => void {
  if (!orca) return () => {};
  try {
    const subscription = orca.on(event, handler);
    return () => subscription.dispose();
  } catch {
    return () => {};
  }
}
