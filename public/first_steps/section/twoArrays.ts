export let empleado: string[] = ['Juan', 'María', 'Pedro', 'Ana'];

let salario: string[] = ['1000', '1500', '1200', '1300'];

for ( let i=0; i <empleado.length; i++) {
    console.log(`El empleado ${empleado[i]} tiene un salario de ${salario[i]}`  )
}