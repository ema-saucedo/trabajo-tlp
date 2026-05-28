let estudiante = {
    nombre: "Emanuel",
    apellido: "Saucedo",
    nota: 6
}

let estado = estudiante.nota >= 6 ? "Aprobó" : "Desaprobó";

console.log(`
Nombre: ${estudiante.nombre}
Apellido: ${estudiante.apellido}
Nota: ${estudiante.nota}
Estado: ${estado}
`)