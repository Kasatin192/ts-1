
function memoize<T extends (...args: any[]) => any>(fn: T): T {
  const cache = new Map<string, ReturnType<T>>();
  return function(...args: Parameters<T>): ReturnType<T> {
    const key = JSON.stringify(args);
    if (cache.has(key)) {
      console.log('--- Результат взят из кэша ---');
      return cache.get(key)!; 
    }
    const result = fn(...args);
    cache.set(key, result);
    return result;
  } as T; 
}

const slowAdd = (a: number, b: number): number => {
  console.log('--- Выполняю сложение ---');
  return a + b;
};

const memoAdd = memoize(slowAdd);

console.log(memoAdd(1, 2)); 
console.log(memoAdd(1, 2)); 