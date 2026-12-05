export function requireDefined<Value>(value: Value | null | undefined, description: string): Value {
  if (value === null || value === undefined) {
    throw new Error(`Expected ${description} to be defined`);
  }
  return value;
}
