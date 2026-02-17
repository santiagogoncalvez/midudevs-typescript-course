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

// typecript no puede inferir los parametros de funciones, solo en casos especiales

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

// Tipar funciones como parámetros
const sayHiFromFunction = (fn: (name: string) => void) => {
   return fn("Miguel");
};

sayHiFromFunction((name: string) => {
   console.log(`Hello ${name}`);
});

// Tipo 'void': se utiliza para indicar que no interesa el retorno de la función, se ignora.
// Se utiliza para tipar funciones que no devuelven nada

// Tipar arrow functions

// 1ra forma
const sumar = (a: number, b: number): number => {
   return a + b;
};

// 2da forma
const restar: (a: number, b: number) => number = (a, b) => {
   return a - b;
};

// Tipo de retorn 'never': se utiliza para indicar que una función nunca va a devolver nada.

// Inferencia de parámetros en funciones anónimas según el contexto
const avengers = ["Hulk", "Iron Man", "Spider Man"];

avengers.forEach((avenger) => {
   // Acá typescript puede inferir el tipo de 'avenger'
   console.log(avenger.toLocaleUpperCase);
});

// Objetos
// let hero = {
//    name: 'thor',
//    age: 1500
// }

// function createHero(name: string, age: number) {
//    return {
//       name,
//       age
//    }
// }

// let thor = createHero('Thor', 1500);

// type Alias
// La creación de tipos siempre se nombran en PascalCase
// type Hero = {
//    name: string;
//    age: number;
// };

// let hero: Hero = {
//    name: "thor",
//    age: 1500,
// };

// function createHero(hero: Hero): Hero {
//    const { name, age } = hero;

//    return {
//       name,
//       age
//    }
// }

// let thor = createHero({name: 'Thor', age: 1500});

// Optional properties
// Permiten especificar si una propiedad es opcional
// type HeroId = `${string}-${string}-${string}-${string}-${string}`;

// type Hero = {
//    // readonly se utiliza para especificar que una propiedad solo es de lectura
//    readonly id?: HeroId;
//    name: string;
//    age: number;
//    isActive?: boolean; //* Propiedad opcional
// };

// let hero: Hero = {
//    name: "thor",
//    age: 1500,
// };

// function createHero(hero: Hero): Hero {
//    const { name, age } = hero;

//    return {
//       id: crypto.randomUUID(),
//       name,
//       age,
//       isActive: true,
//    };
// }

// let thor = createHero({ name: "Thor", age: 1500 });
//console.log(thor.isActive); // -> true

// Union types

// type HeroId = `${string}-${string}-${string}-${string}-${string}`;
// type HeroPowerScale = 'local' | 'planetary' | 'galactic'

// type Hero = {
//    // readonly se utiliza para especificar que una propiedad solo es de lectura
//    readonly id?: HeroId;
//    name: string;
//    age: number;
//    isActive?: boolean; //* Propiedad opcional
//    powerScale?: HeroPowerScale;
// };

// let hero: Hero = {
//    name: "thor",
//    age: 1500,
// };

// function createHero(hero: Hero): Hero {
//    const { name, age } = hero;

//    return {
//       id: crypto.randomUUID(),
//       name,
//       age,
//       isActive: true,
//    };
// }

// let thor = createHero({ name: "Thor", age: 1500 });

// Intersection types

// type HeroId = `${string}-${string}-${string}-${string}-${string}`;
// type HeroPowerScale = 'local' | 'planetary' | 'galactic'

// type HeroBasicInfo = {
//    name: string;
//    age: number;
// };

// type HeroProperties = {
//    // readonly se utiliza para especificar que una propiedad solo es de lectura
//    readonly id?: HeroId;
//    name: string;
//    age: number;
//    isActive?: boolean; //* Propiedad opcional
//    powerScale?: HeroPowerScale;
// };

// type Hero = HeroBasicInfo & HeroProperties;

// let hero: Hero = {
//    name: "thor",
//    age: 1500,
// };

// function createHero(input: HeroBasicInfo): Hero {
//    const { name, age } = input;

//    return {
//       id: crypto.randomUUID(),
//       name,
//       age,
//       isActive: true,
//    };
// }

// let thor = createHero({ name: "Thor", age: 1500 });

// Type indexing
// type HeroProperties = {
//    isActive: boolean;
//    adress: {
//       planet: string;
//       city: string;
//    }
// }

// const AdressHero: HeroProperties['adress'] = {
//    planet: 'earth',
//    city: 'madrid'
// }

// Type from value

// const address = {
//    planet: "earth",
//    city: "madrid",
// };

// type Address = typeof address;

// const addressTwitch: Address = {
//    planet: "earth",
//    city: "madrid",
// };

// Type from function return

// function createAddress() {
//    return {
//       planet: "earth",
//       city: "madrid",
//    };
// }

// type Address = ReturnType<typeof createAddress>;

// Arrays

// const languages: string[] = [];

// const numbers: Array<number> = [];

// languages.push('javascript');
// numbers.push(2);

// const arr: (string | number)[] = [];
// const arr2: Array<string | number> = [];

// type HeroBasicInfo = {
//    name: string;
//    age: number;
// };

// const heros: HeroBasicInfo[] = [];

/*
   ['X', 'O', 'X'] // <- string
   ['X', 'O', 'X'] // <- string
   ['X', 'O', 'X'] // <- string

*/

type CellValue = "X" | "O" | "";

// Tuplas: es un array que tiene un límite fijado de longitud
type GamBoard = [
   [CellValue, CellValue, CellValue],
   [CellValue, CellValue, CellValue],
   [CellValue, CellValue, CellValue],
];

const gameBoard: CellValue[][] = [
   ["X", "O", "X"],
   ["X", "O", "X"],
   ["X", "O", "X"],
];
