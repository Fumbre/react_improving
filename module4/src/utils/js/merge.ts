export function merge<O extends object>(obj1: O) {
  return <T extends object>(obj2: T) => ({
    ...obj1,
    ...obj2
  })
} 