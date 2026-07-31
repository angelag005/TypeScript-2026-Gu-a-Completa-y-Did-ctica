// Arrays: todos los elementos del mismo tipo
let numeros: number[] = [1, 2, 3, 4, 5];
let nombres: Array<string> = ["Ana", "Luis", "Carlos"];

//Arrays de solo lectura (inmutables)
//let constantes: readonly number = [3.14, 2.17, 1.61]; 
//constantes.push(42); Error: propiedades push no existe 

//Tuplas: longitud y tipos fijos por posicion
let coordenada: [number, number] = [4.60, -74.08];
let persona: [string, number, boolean] = ["Ana", 28, true];

//Tuplas con etiquetas (TypeScript 5.x+, legibles y documentadas)
let ubicacion: [latitud: number, longitud: number] = [4.40, -74.08];

//Acceso tipado a elementos de tupla
let lat = ubicacion[0];  //Tipo: number
let lon = ubicacion[1]; //Tipo: number