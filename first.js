// console.log("Hi this is my first JS !!!");
// console.log("Hey Hi Welcome to Visual Studio Code ..");
// console.log("Congratulations !!! u created ur first JS file");

// let a = 25;
// let fullName = "pritam b";
// console.log(a + fullName);

// //object creation

// const student = {
//     fullName : "Pritam B",
//     age:34,
//     marks:80.8,
//     isPass: true
// };

// console.log(student);

// console.log(student["fullName"]);

// console.log(student.marks);

// console.log(student.age = student.age + 2);

// /* Multi line comments 
// Hey this is comment line */

// //Arithmetic Operators 
// let n = 2;
// let b = 3;
// console.log("sum : ",n+b);
// let result = b - n;
// console.log("result = ",result);

// //Expenentiation Operator
// console.log("n ** b = ",n**b)

// //Assignment Operators

// console.log("a += 4",a += 4);

// let age = 15;
// if(age >= 18){
//     console.log("Voting Allowed !!!");
// }else{
//     console.log("NOT Allowed");
// }

// if(age == 15){
//     console.log("CANNOT VOTE");
// }

// let a = prompt("Enter a number");
// if(a > 0){
//     console.log("a is greater than 0");
// }

// alert("Hey this is a alert")

    //Print all even numbers from 0 to 100
// for(let i=0;i<=100;i++){
//     if(i % 2 ==0){
//         console.log(i);
//     }
// }

// let randomNum = 24;
// let userInput = prompt("Guess the number ??");

// while(userInput != randomNum){
//     userInput = prompt("Your guess is incorrect .. Please Guess again ...");
// }

// console.log("Congratulations !! U have guessed the number right")

// let fullName = prompt("Enter your fullname");
// let username = `Your username is :  @${fullName}${fullName.length}`
// console.log(username);

// let uname = "@"+fullName.concat(fullName.length);
// console.log(uname);

// let marks = [98, 97,45,86,100];
// console.log(marks);
// console.log(marks.length);
// console.log(marks[4]);

// for(let i=0;i<marks.length;i++){
//     console.log(marks[i]);
// }

// let heroes = ["spiderman","hulk","antman","shaktiman"];
// for(let i=0;i<heroes.length;i++){
//     console.log(heroes[i].toUpperCase());
// }

// heroes.push("man1","man2");
// console.log(heroes);


function myFunction(msg){
    console.log(msg);
}

function sum(a,b){
    console.log(a+b);
}

myFunction("Hey I love JS !!!!");

sum(6,10);

function countVowels(str){
    let count = 0;
    for(let char of str){
        if(char == 'a' || char == 'e' || char == 'i' || char=='o' || char=='u'){
            count++;
        }
    }
    return count;
}

let count = countVowels("apnacollege");
console.log(`Number of Vovels : ${count}`)


const countVowelsArrow = str =>{
    let count = 0;
    for(let char of str){
        if(char == 'a' || char == 'e' || char == 'i' || char=='o' || char=='u'){
            count++;
        }
    }
    return count;
}

let numOfVowels = countVowelsArrow("remote");
console.log(numOfVowels);

let arr = [2,3,4,5,6];

arr.forEach((val) => {
    console.log(val * val);
});

let marks = [87, 86, 91, 92,95,90];

let filteredMarks = marks.filter((val) => {
    return val > 90;
});

console.log(filteredMarks);

let number = prompt("Enter any number");
let newArray = [];

for(let i=1;i<=number;i++){
    newArray.push(i);
}
console.log(newArray);

let sumArray = newArray.reduce((result,val) =>{ 
    return result + val;
});

console.log(sumArray);

let prodArray = newArray.reduce((result,val) =>{ 
    return result * val;
});

console.log(prodArray);