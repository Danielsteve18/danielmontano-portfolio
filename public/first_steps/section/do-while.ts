
console.log("Hello, TypeScript!") 

 export let base:number = 10;

 let limit:number= 50;

 let acum:number= 1;

do {
    console.log(`${base} * ${limit} = ${base * limit}`)
} while ( acum <= limit );