// 2.4.1 any, unknown, never y void


//unknown: seguro, requiere verificacion antes de usar 
function procesarDato(dato: unknown): string{
   if (typeof dato === "string") {
      return dato.toUpperCase(); // TypeScript sabe que es string aqui 

   }

   if (typeof dato === "number") {
      return dato.toFixed(2); // TypeScript sabe que es number aqui

   }

   return "Tipo no soportado";

}

// never: la funcion nunca retorna normalmente
function lanzarError(mensaje: string): never{
   throw new Error(mensaje);

}

// void: la funcion no retorna un valor 
function saludar(nombre: string): void {
   console.log(`Hola, ${nombre}`);

} 

/*
Evita el tipo any a toda costa. En 2026, usar any es considerado 
una mala práctica grave. Si no conoces el tipo, usa unknown y realiza 
verificaciones de tipo (type guards) antes de operar con el valor.
*/