import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Hydration-safe check for whether the component has mounted on the client. */
export function useMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
