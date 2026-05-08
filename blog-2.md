# Four pillars of OOP

Inheritance, Polymorphism, Abstraction & Encapsulation.

These four pillars help to manage logic and reduce complexity in a large-scale TypeScript project. By following the examples, we can demonstrate this.

Example of Inheritance:

```tsx
class Person {

    name: string;
    age: number;
    address: string;

    constructor (name: string, age: number, address: string){
        this.name= name;
        this.age = age;
        this.address = address;
    }

    getSleep(numberOfHours: number){
        console.log(`${this.name} ${numberOfHours} ghonta ghumai`);
    }
}
class Student extends Person{
    rollNo: number;

    constructor(name: string, age: number, address: string, rollNo: number){
        super(name, age, address);
        this.rollNo=rollNo;

    }
}
```

Here, we don’t have to re-declare the property or method of the parent class in the child class  .It creates a reusable block of code.

Example of Polymorphism:

```tsx
class Person{
    getSleep(){
        console.log(`I am a happy person.  I Sleep for 10 hours`);
    }
}

class Student extends Person {
    getSleep(){
        console.log(`I am a student, I sleep for 8 hours`);
    }
}

class NextLevelDeveloper extends Person{
    getSleep(){
        console.log(`I am a next level Developer. I sleep for 6 hours`);
    }
}

const getSleepingHours = (param: Person) =>{
    param.getSleep();
}

const person1 = new Person()
const person2 = new Student()
const person3 = new NextLevelDeveloper()

getSleepingHours(person3);
```

The same method works differently for different classes.

Abstraction has 2 things. Idea and Implementation.

Example of Abstraction:

```tsx
abstract class MediaPlayer{
    abstract play():void;
    abstract pause():void;
    abstract stop():void;
}

// implementation
class MezbaPlayer extends MediaPlayer{
    play() {
        console.log(`Playing........`);
    }
    pause(): void {
        console.log(`pause music.......`);
    }
    stop(){
        console.log(`Stop music....`);
    }
}
```

Encapsulation: Encapsulation modifies the access level

Example of Encapsulation:

```tsx
class BankAccount {
    readonly userId: number;
    public userName: string;
    protected userBalance: number;

    constructor(userId: number, userName: string, userBalance: number){
        this.userId=userId;
        this.userName= userName;
        this.userBalance= userBalance;
    }

    private addBalance(balance: number){
        this.userBalance = this.userBalance + balance;
    }

    callHiddenMethod(banlance: number){
        this.addBalance(banlance)
    }
}
```

Inheritance reuses and extends code. Polymorphism provides flexible behaviour, Abstraction publishes only essential data, and Encapsulation protects data with access.