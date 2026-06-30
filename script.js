// let h2 = document.querySelector("h2");
// console.dir(h2);

// h2.innerText = h2.innerText + "from Apna College Students"

// let divs = document.querySelectorAll(".Box");
// let count = 1;
// for(div of divs){
//     div.innerText= `unique div ${count}`;
//     count++;
// }

// console.dir(divs);

// let button1 = document.querySelector("#btn1");

// button1.onclick = () => {
//     alert("You clicked me !!!")
// };

// let button2 = document.querySelector("#btn2");
// button2.ondblclick = () => {
//     console.log("You double clicked me !!!")
//     alert("AGASTYA...")
// };

// let div = document.querySelector("div");
// div.onmouseover = () => {
//     alert("You are inside div");
// };



let button1 = document.querySelector("#btn1");
let currentMode = "light";
let body = document.querySelector("body");

let handler = () =>{
    if(currentMode === "light"){
        currentMode = "dark";
        //document.querySelector("body").style.backgroundColor = "black";
        body.classList.add("dark");
        body.classList.remove("light");
    }else{
        currentMode = "light";
        body.classList.add("light");
        body.classList.remove("dark");
        //document.querySelector("body").style.backgroundColor = "white";
    }
    console.log(currentMode);
};


button1.addEventListener("click", handler);


let div = document.querySelector("#div1");
let count = 1;

const handler1 = () => { 
    div.innerHTML =  count++;
    console.log(count);
};

div.addEventListener("mouseover",handler1);