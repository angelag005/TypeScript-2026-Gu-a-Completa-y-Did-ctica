// 2.2 Tipos Primitivos

// String: texto
let nombre: string = "María";
let saludo: string = `Hola, ${nombre}`; // Template literal

// Number: numeros enteros y decimales
let edad: number = 25;
let precio: number = 99.99;
let hexadecimal: number = 0xFF;

// Boolean: verdadero o falso
let activo: boolean = true;
let eliminado: boolean = false;

// BigInt: numeros muy grandes (ES2020+)
let distanciaEstelar: bigint = 9461000000000000n;

// Symbol: identificador único
let id: symbol = Symbol("identificador");

// Null y Undefined
let vacio: null = null;
let indefinido: undefined = undefined;

/*CONSEJO PRACTICO:

En la mayoría de los casos, TypeScript puede inferir el tipo automáticamente. Escribe let nombre =
"María" y TypeScript sabrá que es string. Usa anotaciones explícitas solo cuando la inferencia no sea
obvia o para parámetros de funciones.
*/