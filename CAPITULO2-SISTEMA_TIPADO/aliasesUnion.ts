
// Type Alias: crear un nombre para un tipo
type Edad = number;
type Nombre = string;
type EstadoCivil = "Soltero" | "Casado" | "Divorciado" | "Viudo";

// Union Types: aceptar multiples tipos 
type ID = string | number;

let usuarioId: ID = "abc-123" // valido
usuarioId = 456; // valido
//usuario = true Error: boolean no asignable a ID

//objetos con Types Alias
type Estudiante = {
   nombre: string;
   edad: number;
   carrera: string; 
   matricula: string;
   promedio?: number; // ? = propiedad opcional

};

const alumno: Estudiante = {
   nombre: "Carlos Perez",
   edad:22,
   carrera: "Ingenieria de sistemas",
   matricula: "2024-001",
   // promedio es opcional, no es necesario incluirlo

};
