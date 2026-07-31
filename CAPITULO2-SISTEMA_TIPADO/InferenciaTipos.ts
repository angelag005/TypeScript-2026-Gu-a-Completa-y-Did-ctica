// 2.3 Inferencia de Tipos

//TypeScript INFIERE los tipos automaticamente:
let ciudad = "Bogota";     // tipo inferido: string
let poblacion = 8000000;  // tipo inferido: number
let esCapital = true;    // tipo inferido: boolean

// La inferencia tambien funciona con expresiones complejas: 
let resultado = 10 + 20;         //tipo inferido: number
let mensaje = `Hola ${ciudad}`; //tipo inferido: string

// ¡TypeScript detecta errores gracias a la inferencia!
// ciudad = 42; // Type "number" is not assignable to type "string"
