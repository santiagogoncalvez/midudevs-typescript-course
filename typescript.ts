const person = {
   name: "Pepe",
   age: 30,
};

//* Siempre evitar en typescript escribir tipos (los menos tipos posibles), todo lo que typescript pueda hacer automáticamente por nosotros dejar que lo haga.

// Esto estaría bien
const number = 1;
// Esto es innecesario porque se infiere
const number2: number = 1;

// ❌ number = 'hello'
// ❌ number.propiedadInexistente

// Tipos en typescript
let a = "hello";
let b: null = null;
let c: undefined = undefined;

// Cuando typescript no sabe inferir un tipo lo pone como un tipo 'any'
// Cuando el tipo es 'any' además de que significa que puede ser cualquier dato también significa que se IGNORA el tipado de typscript
// En otras palabras, es una forma de saltarte/escapar el typechecking de typescript
let d;
let e: any = "hello";
e.toUpperCase(); //? no recoce que el método pertenezca al tipo

// El tipo 'unknow' se usa cuando no se sabe cuál es el tipo. Lleva consigo ciertos errores como no poder acceder a propiedades del elemento al no saber el tipo del que es
let f: unknown = "hello";

// Inferencia
const sum = number + number2;

// Functions
function saludar(name: string) {
   console.log(`Hello ${name}`);
}

saludar("Pepe");
//❌ saludar(2)

// 1ra forma
function saludarWhitAge({ name, age }: { name: string; age: number }) {
   console.log(`Hello ${name}, tienes ${age}`);
}

// 2da forma
// function saludarWhitAge(persona: { name: string; age: number }) {
//    const { name, age } = persona;
//    console.log(`Hello ${name}, tienes ${age}`);
// }

saludarWhitAge({ name: "Pepe", age: 30 });

// Inferencia del tipo de retorno
function hablar({ name, age }: { name: string; age: number }) {
   console.log(`Hey ${name}`);

   return age;
}

// Explicitar devolución de función
function hablar2({ name, age }: { name: string; age: number }): number {
   console.log(`Hey ${name}`);

   return age;
}

// Funciones como parámetros
const sayHiFromFunction = (fn) => {
   return fn("Miguel");
};

sayHiFromFunction((name) => {
   console.log(`Hello ${name}`);
});
