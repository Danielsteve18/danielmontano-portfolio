
// let base:number = 10;

// let limit:number= 10;

export function tableMultiPrint (base:number, limit:number = 10 ): void {

    console.log(`Tabla de multiplicar del ${base} hasta el ${limit}`);

    for(let acum:number=1; acum <= limit; acum++){
        console.log(`${base} * ${acum} = ${base * acum}`);
    }

    return;
};