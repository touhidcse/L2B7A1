// Problem 1:

const filterEvenNumbers = (arrayOfNumbers: number[]) : number[]=>{
    
    return arrayOfNumbers.filter((n: number): boolean=> n % 2 === 0)

}

// Problem 2:

const reverseString=(inputString: string) : string =>{
    return inputString.split("").reverse().join("");
} 

// Problem 3:

type  StringOrNumber = string | number;
const checkType = (value: StringOrNumber)=>{
    if(typeof value==="string"){
        return "String";
    }
    else if (typeof value === 'number'){
        return "Number";
    }
}

// Problem 4:

const getProperty = <T> (ob:T, key: keyof T)=>{
    return ob[key];
}

// Problem 5:

interface Book {
    title: string;
    author: string;
    publishedYear: number;

}

const toggleReadStatus = (b: Book) =>{
     return{
        ...b,
        isRead:true,
     }
}

// Problem 6:

class Person{
    name: string;
    age: number;
    constructor(name: string, age: number){
        this.name=name;
        this.age=age;
    }
}

class Student extends Person{
    grade: string;
    constructor(name: string, age: number, grade: string){
        super(name , age)
        this.grade=grade;
    }
    getDetails(){
        return (`"Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}";`)
    }
}

//Problem 7:

const getIntersection = (arrOfn1: number[], arrOfn2: number[]) : number[]=>{
    return arrOfn1.filter((n)=>arrOfn2.includes(n));
}

