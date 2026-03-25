// Задание 4
type Schema = Record<string, "string" | "number" | "boolean">;
function typedObject<T extends Schema>(schema: T) {
  return new Proxy({} as any, {
    set(target, prop: string, value: any) {
      if (prop in schema) {
        const expectedType = schema[prop];
        const actualType = typeof value;

        if (actualType !== expectedType) {
          throw new TypeError(
            `Неверный тип для поля "${prop}": ожидался ${expectedType}, а получен ${actualType}`
          );
        }
      }
      target[prop] = value;
      return true;
    }
  }) as { [K in keyof T]: T[K] extends "string" ? string : T[K] extends "number" ? number : boolean };
}

const user = typedObject({
  name: "string",
  age: "number",
});
user.name = "Ivan"; 
user.age = 20;     
console.log(user);