
// Literal Types: valores exactos como tipos
type Direccion = "norte" | "sur" | "este" | "oeste";
let rumbo: Direccion = "norte"; // bien
//rumbo = "noroeste"; //error

type CodigoHTTP = 200 | 201 | 400 | 404 | 500;
let status: CodigoHTTP = 200; // bien

// Intersection Types: combinar tipos con &
type conDireccion = { direccion: string; ciudad: string};
type conTelefono = {telefono: string; extension?: number}

type Contacto = conDireccion & conTelefono;

const constacto: Contacto = {
   direccion: "Calle 123 #45-67",
   ciudad: "Bogota",
   telefono: "+57 300 123 4567",
   extension: 101,

} 