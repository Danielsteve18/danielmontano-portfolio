// el alumno aprueba con 60 o más puntos, de lo contrario reprueba.
//A>= 90 Excelente
//B>= 80 Muy Bueno
//C>= 70 Bueno
//D>= 60 Aprobado
//F< 60 Reprobado
console.log("Hello, TypeScript!") 

export let grade:number = 60

if (grade >= 90) {
    console.log("El estudiante resibe: A");
} else if (grade >= 80) {
    console.log("El estudiante resibe: B");
} else if (grade >= 70) {
    console.log("El estudiante resibe: C");
} else if (grade = 60) {
    console.log("El estudiante resibe: D");
} else {
    console.log("El estudiante resibe: F");
}
