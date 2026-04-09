interface Person {
    name: string;
    age: number;
    city: string;
}

export let person: Person = {
    name: "Alice",
    age: 30,
    city: "New York"
};

console.log(`Name: ${person.name}, Age: ${person.age}, City: ${person.city}`);      