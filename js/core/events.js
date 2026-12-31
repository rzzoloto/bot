// Шина событий: модули общаются через неё и не зависят друг от друга.
export function createBus() {
  const listeners = new Map();
  return {
    on(name, fn) {
      if (!listeners.has(name)) listeners.set(name, new Set());
      listeners.get(name).add(fn);
      return () => listeners.get(name).delete(fn);
    },
    emit(name, data) {
      listeners.get(name)?.forEach((fn) => fn(data));
    },
  };
}
