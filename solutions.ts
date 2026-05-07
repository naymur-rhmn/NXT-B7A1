  
// Problem 1
function filterEvenNumbers (arr: number[]): number[] {
    return arr.filter((num) => num % 2 === 0);
}
 

// Problem 2
const reverseString = (str: string) : string => {
    return str.split("").reverse().join("") 
} 


// Problem 3
type StringOrNumber = number | string;

const checkType = (value: StringOrNumber) : "String" | "Number" => {
    return typeof value === "string" ? "String" : "Number";
}


// Problem 4
const user = { id: 1, name: "John Doe", age: 21 };

const getProperty = <T>(obj : T, key: keyof T)  => {
    return obj[key]
} 


// Problem 5
interface Book {
    title: string;
    author: string;
    publishedYear: number
}

const myBook = { title: "TypeScript Guide", author: "Jane Doe", publishedYear: 2024 };

function toggleReadStatus (book: Book) : Book & {isRead: boolean } {
    return {...book, isRead: true}
}



// Problem 6
class Person {
    name: string;
    age: number

    constructor( name : string, age: number) {
        this.name = name;
        this.age = age
    }
}
class Student extends Person {
    grade: string;

    constructor(name: string, age:number, grade: string) {
        super(name, age);
        this.grade = grade
    }

    getDetails() : string {
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`
    }
}


// Problem 7
function getIntersection (arr1: number[], arr2: number[]) : number[] {
    const set1 = new Set(arr1)
    return arr2.filter(num => set1.has(num))  
}

