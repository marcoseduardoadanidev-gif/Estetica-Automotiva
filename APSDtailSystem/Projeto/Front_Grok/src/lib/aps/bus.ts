type Fn = () => void;
const subs = new Set<Fn>();

export function emit() {
  subs.forEach((fn) => fn());
}

export function subscribe(fn: Fn) {
  subs.add(fn);
  return () => {
    subs.delete(fn);
  };
}
