# Generics

Generics dynamically handle type. By using is , we can write flexible code in TypeScript.

It dynamically generalizes the types, functions, interface, etc.

syntex: type GenericArray<T> = Array<T>

Example of generics with a function where reusing a function and stay strict typed regardless of data structure uses:

```tsx
const createArrayWithGeneric = <T> (value: T) =>{
    return [value];
}

const arrString = createArrayWithGeneric('apple');

const arrNum = createArrayWithGeneric(20);

const arrObj = createArrayWithGeneric(
    {
        id: 123,
        name: 'next Level'
    }
);
```

Example of generics with Interface:

```tsx
interface Developer <T, X=null> {
    name: string;
    salary: number;
    device: {
        brand: string;
        model: string;
        releasedDate: string;

    };
    
    smartWatch: T;
    bike?: X;
}
```

Hence, by using generics, we can build reusable components and function easily. Generics make type-safe code.