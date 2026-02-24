import { GitHubAPIResponse } from "./types";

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
// const avengers = ["Hulk", "Iron Man", "Spider Man"];

// avengers.forEach((avenger) => {
//    // Acá typescript puede inferir el tipo de 'avenger'
//    console.log(avenger.toLocaleUpperCase);
// });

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

// type CellValue = "X" | "O" | "";

// Tuplas: es un array que tiene un límite fijado de longitud
// type GamBoard = [
//    [CellValue, CellValue, CellValue],
//    [CellValue, CellValue, CellValue],
//    [CellValue, CellValue, CellValue],
// ];

// const gameBoard: CellValue[][] = [
//    ["X", "O", "X"],
//    ["X", "O", "X"],
//    ["X", "O", "X"],
// ];

// Enums

// Los enums son una característica de typescript que sirven para definir un conjunto de constantes con nombre.
// No son solo una capa de tipado, sino que también generan código real en JavaScript al compilar.

// Hay 2 formas declarar enums

// 1ra forma: esta genera código javascript por detrás
enum ERROR_TYPES {
   NOT_FOUND,
   UNAUTHORIZED,
   FORBIDDEN,
}

// 2da forma: es poniendole 'const' adelante. Esta no genera código javascript por detras los usa directamente
const enum ERROR_TYPES_2 {
   NOT_FOUND,
   UNAUTHORIZED,
   FORBIDDEN,
}

// Siempre que se pueda utilizar la opción con 'const' para no generar código de más.
// Si se está crearndo una biblioteca, librería, un componente o una parte de una aplicación que se va a consumir desde fuera hay que usar 'enum' sin 'const'

function showMessage(errorType: ERROR_TYPES) {
   if (errorType === ERROR_TYPES.NOT_FOUND) {
      console.log("No se encuentra el recurso");
   } else if (errorType === ERROR_TYPES.UNAUTHORIZED) {
      console.log("No tienes permisos para acceder");
   } else if (errorType === ERROR_TYPES.FORBIDDEN) {
      console.log("No tienes permisos para acceder");
   }
}

// Aserciones de tipos

// const canvas = document.getElementById('canvas') as HTMLCanvasElement

// Esto no es del todo correcto porque se pierde la verificación si el elemento es nul

// Lo correcto sería hacer la aserción después de la comprobación
// const canvas = document.getElementById("canvas");

// // Aca se verifica que el elemento exista y que sea una instancia del tipo que quermos
// if (canvas instanceof HTMLCanvasElement) {
//    // Este código es todo javascript, pero typescript en este punto por la inferencia puede detectar el tipo de 'canvas'
//    const ctx = canvas.getContext("2d");
// }

// // Fetching de datos en TypeScript

// const API_URL = "https://api.github.com/search/repositories?q=javascript";

// const response = await fetch(API_URL);

// if (!response.ok) {
//    throw new Error("Request failed");
// }

// const data = (await response.json()) as GitHubAPIResponse;

// const repos = data.items.map((repo) => {
//    return {
//       name: repo.name, // Esto no significa que esto sea seguro, la api puede devolver otra cosa o la propiedad no existe. No se estan validando los datos en tiempo de ejecución.
//       //* Para validar los datos en tiempo de ejecución se puede usar TypeScript Zod
//       id: repo.id,
//       url: repo.html_url,
//    };
// });

// Interfaces

// Son otra forma de definir contratos que tienen que seguir los objetos

// interface Hero {
//    id: string;
//    name: string;
//    age: number;
//    saludar: () => void;
// }

// const hero: Hero = {
//    id: "1",
//    name: "Spiderman",
//    age: 30,
//    saludar: () => console.log("Hola"),
// };

// Se pueden anidar

// interface Heros {
//    groupName: string;
//    heroList: Hero[];
// }

// Algo que no se puede hacer exactamente igual con las interfaces es extender.
// interface Avenger extends Hero {
//    type: "avenger";
// }

// Hay 2 formas de declarar las funciones

// 1ra forma
// interface CarritoOps{
//    add: (product: string) => void;
// }

// 2da forma
// interface CarritoOps2 {
//    add(product: string): void;
// }

// Diferencia IMPORTANTE entre los tipos y las interfaces

// Se puede escribir una interfaz una vez y luego escribir la otra vez y lo qeu va a suceder es que se va a extender la itnerfaz con lo que se declaro en la segunda vez.
// Se extiende automáticamente.

// interface CarritoOps {
//    add: (product: string) => void;
// }

// interface CarritoOps {
//    delete: (product: string) => void;
// }

// const ops: CarritoOps = {
//    add: (product) => console.log(product),
//    delete: (product) => console.log(product),
// };

// Esto es riesgoso porque si no te das cuenta podés declarar 2 veces la mimsa interfaz y extender sin querer una interfaz.

// Esto con los tipos no funciona, TypeScript lanza un error de duplicación de tipos.

// Interfaces o tipos

// En general usar tipos, las interfaces son bastante claras para utilizar con objeto o clases.

// Narrowing

// El narrowing (o estrechamiento) en TypeScript es la técnica de reducir un tipo de dato más amplio (como string | number) a uno más específico (string o number) dentro de un bloque de código, basándose en comprobaciones de tiempo de ejecución (runtime). Esto permite al compilador entender mejor el tipo, evitando errores y mejorando la seguridad al usar propiedades o métodos específicos del tipo concreto.

// function showLenght(object: string | number) {
//    if (typeof object === "string") {
//       return object.length;
//    }

//    return object.toString().length;
// }

// showLenght("1");
// showLenght(1);

// interface Mario {
//    company: string;
//    name: string;
//    jump: () => void;
// }

// interface Sonic {
//    company: string;
//    name: string;
//    run: () => void;
// }

// type Character = Mario | Sonic;

// Type guard
// Un Type Guard (protector de tipos) en TypeScript es una técnica que permite comprobar y restringir el tipo de una variable en tiempo de ejecución, asegurando que se trate del tipo correcto dentro de un bloque de código.

// Función que dice si el personaje es Mario o es Sonic
// function checkIsSonic(character: Character): character is Sonic {
//    return (character as Sonic).run !== undefined;
// }

// ESTO HAY QUE EVITARLO
// Solo se debería usar en caso de necestiralos
// Hace que el código sea mucho más verboso y que se tengan que hacer muchas más comprobaciones.
// function play(character: Character) {
//    if (checkIsSonic(character)) {
//       character.run();
//    }
// }

// Tipo Never

// En este caso se llegaría a un tipo never en una situación en la que no se debería acceder por contexto a una variable, por lo tanto es de tipo never porque en esa instancia no debería ser de ningun tipo.

// function fn(x: string | number) {
//    if (typeof x === "string") {
//       // x es string
//       x.toUpperCase();
//    } else if (typeof x === "number") {
//       // x es number
//       x.toFixed()
//    } else {
//       x // <- es never
//    }

// }

// Clases

// class Avenger {
//    // Las propiedades en las clases se tipan al principio de la clase

//    // Hacer de solo lectura una propiedad
//    readonly name: string;

//    // Hacer privada una propiedad. Hay 2 formas:

//    // 1ra forma: nativa de javascript, agregarle '#' al inicio de la propiedad
//    //#powerScore: number;

//    // 2da forma: con TypeScript, pero esto en runtime no ejecuta nada de javascript, es solo capa de typescript, no se transpila.

//    private powerScore: number;

//    // Se puede hacer privado y de solo lectura
//    private readonly wonBattles: number = 0;

//    // La propiedad 'public' es la es es por defecto, aclare o no.
//    public age: number = 0;

//    // Propieda 'protected':
//    // Una propiedad protected solo es accesible desde dentro de la clase donde se definió Y desde sus clases hijas (las que heredan de ella).
//    // A diferencia de private, que es como un diario bajo llave que nadie más puede leer, protected es como una herencia familiar: los extraños no pueden verla, pero tus hijos sí pueden usarla.
//    protected height: number = 0;

//    constructor(name: string, powerScore: number) {
//       this.name = name;
//       this.powerScore = powerScore;
//    }

//    get fullName() {
//       return `${this.name}, de poder ${this.powerScore}`;
//    }

//    set power(newPower: number) {
//       if (newPower <= 100) {
//          this.powerScore = newPower;
//       } else {
//          throw new Error("Power score cannot be more than 100");
//       }
//    }
// }

// const avenger = new Avenger('Spiderman', 80);

// También se puede tipar una clase a través de interfaces

interface Hero {
   name: string;
   powerScore: number;
   wonBattles: number;
   age: number;
}

class Avenger implements Hero {
   // 'implements' no agrega los atributos javascript de la clase, hay que declararlos igual.
   name: string;
   powerScore: number;
   wonBattles: number = 0;
   age: number = 0;

   constructor(name: string, powerScore: number) {
      this.name = name;
      this.powerScore = powerScore;
   }

   get fullName() {
      return `${this.name}, de poder ${this.powerScore}`;
   }

   set power(newPower: number) {
      if (newPower <= 100) {
         this.powerScore = newPower;
      } else {
         throw new Error("Power score cannot be more than 100");
      }
   }
}

const avenger = new Avenger("Spiderman", 80);

// Genéricos
// Los genéricos son una característica en la cual se le pasa por parámetros a una función, clase o interface los tipos que se van a utilizar.

// Ejemplo para entender el uso de los genéricos

// Se declara una función que crea un array de cualquier tipo
// function getArray(items: any[]): any[] {
//    return new Array().concat(items);
// }

// getArray(["string", 1, 2, 3]);

// El tema es que después si se quisiera tener un array de un solo tipo y comprobar y asegurar que sea de un solo tipo no se podría
// const stringArray = getArray(["string"]);
// stringArray.push(1)

// Si se quisiera especificar el tipo de los valores que tendrá el array cuando llame a la función ahí se tendrían que usar los genéricos
function getArray<T>(items: T[]): T[] {
   return new Array<T>().concat(items);
}

// Los genéricos definen una o varias 'variables de tipo' entre corchetes angulares (< >) para identifiar el tipo o los tipos que se van a pasar al componente.
// Las variables de tipo también se conocen como 'parámetros de tipo' o parámetros genéricos.
// En el ejemplo anterior la variable de tipo se denomina <T>. 'T' es un nombre común para un genérico, pero se puede asignar el nombre que se quiera.

// Ahora al usar genéricos y especificar el tipo por inferencia o explicitamente al llamar a la función asignar otro tipo daría un error

// const stringArray = getArray(["string"]);
// O también si se quiere explicitar
// const stringArray = getArray<string>(["string"]);

// stringArray.push(1)

// Uso de varias variables de tipo

// Se puede usar más de una variable genérica

// function identity<T, U>(value: T, message: U): T {
//    console.log(message);
//    return value;
// }

// let returnNumber = identity<number, string>(100, "Hello");
// let returnString = identity<string, string>("100", "Hello");

// Uso de los métodos y las propiedades genéricas de un tipo genérico.

// Si se agrega la instrucción 'let result: T = value + value;' a la función identyty, TypeScript genera el error "La parte izquierda de una operación aritmética debe ser de tipo 'any', 'number' o 'bigint' o un tipo de numeración"  porque no sabe que valor se le pasara en tiempo de ejecución.
// Además el resultado sería distinto dependiendo si se hace la operación con 2 numeros o con 2 strings y eso no tiene forma de saberlo de antemano.

// type ValidTypes = string | number;

// function identity<T extends ValidTypes, U>(value: T, message: U): T {
//    let result: T = value + value; // Error
//    console.log(message);
//    return value;
// }

// Uso de restricciones genéricas para limitar los tipos

// Se puede restringir los tipos que el parámetro 'value' puede aceptar a un intervalo de tipos en el que puede realizar una operación de adición, en lugar de aceptar cualquier tipo posible.

// Esto se denomina 'restricción genérica.

// type ValidTypes = string | number;

// function identity<T extends ValidTypes, U>(value: T, message: U): T {
//    let result: T = value + value; // Error
//    console.log(message);
//    return value;
// }

// Aún así, aunque se aplique una restricción, esto sigue dando un error.

// ERROR: El operador '+' es ambiguo en genéricos.
// TypeScript no puede garantizar si T será 'string' (concatenación) o 'number' (suma),
// ni que el resultado sea compatible con el tipo T original.
// El operador '+' no puede ser aplicado a tipos 'T' y 'T

// Uso de restricciones de tipos con genéricos

// Mediante la validación de tipos en runtime, TypeScript ahora si puede realizar la operación ya que puede diferenciar los tipos para cada operación.

// type ValidTypes = string | number;

// function identity<T extends ValidTypes, U>(value: T, message: U) {
//    let result: ValidTypes = "";

//    if (typeof value === "number") {          // Es un número
//       result = value + value;                // Ok
//    } else if (typeof value === "string") {   // Es un string
//       result = value + value;                // Ok
//    }

//    return value;
// }

// Nota: solo se puede usar una restricción de tipos 'typeof' para comprobar tipos primitivos 'string', 'number, 'bigint', 'function', 'boolean', 'symbol', 'object' y sin definir.
// Para comprobar el tipo de una clase, use una restricción de tipos 'instanceof'

// Declaración de una interfaz genérica

// Declare una interfaz simple denominada 'Identity' que tenga dos propiedades, 'value' y 'message' y dos variable de tipo genérico 'T' y 'U', para los tipos de las propiedades

// interface Identity<T, U> {
//    value: T;
//    message: U;
// }

// // Declare dos variables usando la interfaz 'Identity' como tipo de objeto
// const identity: Identity<number, string> = {
//    value: 1,
//    message: "Hello Twitch",
// };

// const identity2: Identity<number, number> = {
//    value: 1,
//    message: 2,
// };

// Declaración de una interfaz genérica como un tipo de función

// Declare una interfaz genérica denominada 'ProcessIdentity' que incluya la signatura genérica de un método, '(value: T, message: U): T'. Observe que el método no tiene nombre de esta manera puede aplicarlo a cualquier función con signatura de tipo coincidente.

// interface ProcessIdentity<T, U> {
//    (value: T, message: U): T;
// }

// const processIdentity: ProcessIdentity<number, string> = (value, message) => {
//    console.log(message);
//    return value;
// };

// Otra forma de hacerlo
// const processor = (value: number, message: string): number => {
//    console.log(message);
//    return value;
// };

// const processorUsingInterface: ProcessIdentity<number, string> = processor;

// Declaración de una interfaz genérica como un tipo de clase

// Declare una interfaz denominada 'ProcessIdentity' que tenga dos propiedades, 'value' y 'message', y dos variables de tipo genérico , 'T' y 'U', para los tipos de las propiedades. Después, agregue una signatura genérica de un método denominado 'process' que devuelva un valor de tipo 'T'.

// interface ProcessIdentity<T, U> {
//    value: T;
//    message: U;
//    process(): T;
// }

// Defina una clase genérica denominada 'ProcessIdentity' que implemente la interfaz 'ProcessIdentity'. En este caso asigne a los tipos de variable de la clase 'processIdentity' los nombre 'X' e 'Y'. Puede usar nombres de variable diferentes en la interfaz y en la clase porque el valor del tipo de propaga y el nombre de variable no importa.

// class processIdentity<X, Y> implements ProcessIdentity<X, Y> {
//    value: X;
//    message: Y;

//    constructor(val: X, msg: Y) {
//       this.value = val;
//       this.message = msg;
//    }

//    process(): X {
//       console.log(this.message);
//       return this.value;
//    }
// }

// let processor = new processIdentity<number, string>(100, "Hello");

// Definición de una clase genérica

// También se puede declarar una clase genérica sin una interfaz. En este ejemplo se declara 'processIdentity' como una clase genérica sin implementar la clase 'ProcessIdentity'

class processIdentity<X, Y> {
   value: X;
   message: Y;

   constructor(val: X, msg: Y) {
      this.value = val;
      this.message = msg;
   }

   process(): X {
      console.log(this.message);
      return this.value;
   }
}

let processor = new processIdentity<number, string>(100, "Hello");

// Utility types

// Utility types por ver:
/*
   - Omint
   - Pick
   - Partial
   - Required
   - Record
   - Parameter
   - ReturnType
*/

interface User {
   name: string;
   age: number;
   email: string;
   password: string;
   phone?: string;
   address?: string;
   city?: string;
}

// Omint
// Construye un tipo seleccionando todas las propiedades de 'Type' y eliminando 'Keys' (literal de cadena o unión de literales de cadena). Es lo opuesto a 'Pick'.

type UserProfile = Omit<User, "password" | "email">;
interface UserProfileInterface extends Omit<User, "password" | "email"> {}

// Pick
// Construye un tipo seleccionando el conjunto de propiedades 'Keys' (literal de cadena o unión de literales de cadena) de 'Type'.

type UserProfilePick = Pick<User, "phone" | "name" | "email">;

// Partial
// Construye un tipo con todas las propiedades de 'Type' configuradas como opcionales. Esta utilidad devolverá un tipo que representa todos los subconjuntos de un tipo dado.

// type UserPartial = Partial<User>

// Todas las propiedades opcionales menos una
type UserPartial = Partial<User> & { name: string };

const user: UserPartial = {
   name: "Tom",
};

// Required
// Construye un tipo que consta de todas las propiedades de 'Type' establecidas como obligatorias. Es lo opuesto a Parcial.

// type UserRequired = Required<User>

// Todas las propiedades obligatorias menos una
type UserRequired = Partial<User> & { name: string };

// Records
// Construye un tipo de objeto cuyas claves de propiedad son 'Keys' y cuyos valores de propiedad son 'Type'. Esta utilidad permite asignar las propiedades de un tipo a otro.

type CatName = "miffy" | "boris" | "mordred";

interface CatInfo {
   age: number;
   breed: string;
}

const cats: Record<CatName, CatInfo> = {
   miffy: { age: 10, breed: "Persian" },
   boris: { age: 5, breed: "Maine Coon" },
   mordred: { age: 16, breed: "British Shorthair" },
};

// Caso de uso: reductores

// interface DataType {
//    name: string;
//    age: number;
// }

// const data: DataType[] = [
//    { name: "Jhon", age: 30 },
//    { name: "Pepe", age: 40 },
// ];

// const result = data.reduce((acc: Record<string, DataType>, curr, index) => {
//    acc[String(index)] = {
//       ...curr,
//    };

//    return acc;
// }, {});

// Parameters
// Construye un tipo de tupla a partir de los tipos utilizados en los parámetros de una función de tipo 'Tipo'.
//Para funciones sobrecargadas, estos serán los parámetros de la última firma; consulte Inferencia dentro de tipos condicionales.

// Parametros separados
// function createUser(userName: string, password: string) {
//    return { userName, password };
// }

// type CreateUserInput = Parameters<typeof createUser>;

// const data: CreateUserInput = ['tom', '123'];

// createUser(...data)

// Objeto como único parámetro
// function createUser({
//    userName,
//    password,
// }: {
//    userName: string;
//    password: string;
// }) {
//    return { userName, password, secret: 123 };
// }

// type CreateUserInput = Parameters<typeof createUser>[number]; // Esto selecciona cualquier índice del array como tipo

// const data: CreateUserInput = { userName: "tom", password: "123" };

// createUser(data);

// ReturnType
// Construye un tipo que consiste en el tipo de retorno de la función 'Tipo'.
// Para funciones sobrecargadas, este será el tipo de retorno de la última firma; consulte Inferencia dentro de tipos condicionales.

// type CreateUserResult = ReturnType<typeof createUser>

// Si la función de la cuál se quiere extraer el retorno es una promesa el proceidimiento para extrar el retorno de la función es el siguiente:

async function createUser({
   userName,
   password,
}: {
   userName: string;
   password: string;
}) {
   return { userName, password, secret: 123 };
}

type CreateUserResult = Awaited<ReturnType<typeof createUser>>;
