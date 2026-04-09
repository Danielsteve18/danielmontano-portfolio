

console.log("Hello, Tareas TypeScript!") 

function convert_Libakg(libras: number): number {

    let kilogramos = libras * 0.453592;
    return kilogramos;
};

function convertKmaMillas(kilometros: number): number {
    let millas = kilometros * 0.621371;
    return millas;
}

function areaTriangulo(base: number, altura: number): number {
    let area = (base * altura) / 2;
    return area;
}

function arregloMayor(arreglo: number[]) {

    let mayor: number = arreglo[0];

    for (let i = 0; i < arreglo.length; i++) {
        
        

        if ( arreglo[i]> mayor ){
            mayor = arreglo[i];
        }
    }
   
    return mayor;
}

function printParImpar(numeros: number[]) {
    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] % 2 === 0) {
            console.log(numeros[i] + " es par");
        } else {
            console.log(numeros[i] + " es impar");
        
        }
    }
}

function printTable (){

 

    for (let i = 1; i <= 5; i++) {

        let base: number = i;

        for (let j = 1; j <= 5; j++) {
            console.log(`${base * j}\n`)
            }

        }            
};

function Max (a: number, b: number, c: number) {
    let max = a;

    if (b > max) {
        max = b;
    }

    if (c > max) {
        max = c;
    }

    return max;
}

function lengthString (arreglo: string[]){

    let longest: string = arreglo[0];

    for (let i = 1; i < arreglo.length; i++) {
        if (arreglo[i].length > longest.length) {
            longest = arreglo[i];
        }
    }

    return longest;
} 

function countLeters (arreglo: string[]) {

    let letra: string = "a"
    let count: string[] = [];

    for (let i = 0; i < arreglo.length; i++) {
        if (arreglo[i].startsWith(letra)) {
            count.push(arreglo[i]);
        }
    }
    return count;
}