// Tells the Hero when the Preloader has started to open.
let revealed = false;
const listeners = new Set<() => void>();

export const isRevealed = (): boolean => revealed;

export function reveal(): void {
  revealed = true;
  listeners.forEach((listener) => listener());
  listeners.clear();
}

export function onReveal(listener: () => void): () => void {
  if (revealed) listener();
  else listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}