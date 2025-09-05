//  Functions -- are block of code that performs a specific task.
//  We declare a function by using the keyword function, function name, (), and {}.
//  Types of functions

//  1.  Named/Regular function
//  e.g function greetMe(){}

function greetMe(){
    console.log('Hello');
}
greetMe();        // Invoking or Calling a function


//  2.  Arrow function -- concise/shorthand way of writing function
//  e.g ()=>{}

let greet = () => {
    console.log("Hello world");
};
greet();


//  Callback function
//  Set interval

let count = 0;
let intervalId = setInterval(() => {
    console.log(count++);
    
    console.log("this is javascript");
    
}, 5000);

clearInterval(intervalId);

//  setTimeout

let timeOut = setTimeout(() => {
    console.log("say hello");
}, 5000);




// let age = 18;
// let canDrive = true;
// let canVote = false;

// function checkEligibility() {
//     if (age || canDrive || canVote){
//         alert('she is old enough')
//     }else{
//         alert('wait till you are 18')
//     }
// };

// checkEligibility()



// function checkEligibility(age) {
//     if (age > 18) {
//         alert('she is 18')
//     }else if (age >= 18) {
//         alert('she is old enough')
//     }else {
//         alert('age not defined')
//     }
// };

// checkEligibility(18)
// checkEligibility(19)


//  SCOPE--we have two types of scope
//  1. Global scope variable -- are variables declared outside a function block and can be reused in any part of our code
//  2. local scope variable. -- are variables declared within a function, and they're limited within that function block

let userName = 'Bello';         // Global Scope variable
function sayName(){
    console.log(userName);

    userName = 'Sharon';        
    console.log(userName);

    let use1 = 'Vick';          // Local Scope variable
    console.log(use1);
}
sayName();

//  console.log(use1);  can't be used outside of the function block

userName = 'Joe';
console.log(userName);


//  ARGUMENT AND PARAMETERS
//  Parameters -- are your variables but they're associated with function, when a parameter is declared in a function block, it automatically becomes a local scope variable.
//  A parameter must have an argument.
//  Argument are values sent to a parameter.

function sayHello(message) {
    console.log(message);
}

sayHello("Javascript is fun");
sayHello(10);
sayHello(true);


function getSum(num1, num2){
    console.log(num1);
    
    let sum = num1 + num2;
    console.log(sum);
}
getSum(10, 20)  // or we can set the value to par inside the parameter



//  DOM (Document Object Model)
//  The DOM IS A PROGRAMMING INTERFACE THAT REPRESENTS AN HTML OR XML DOCUMENT AS A TREE STRUCTURE.
//  Every element (tags, attribute, text etc) is treated as a node in the tree.
//  js can use the DOM TO:
//  SELECT ELEMENTS(document.getElementId) etc.
//  MODIFY ELEMENTS(styles, change content).
//  ADD OR REMOVE ELEMENTS DYNAMICALLY(appenchild, remove, createElement)

//  EVENTS -- ARE ACTIONS THAT HAPPEN IN THE BROWSER(E.g click, hover, press key, scroll, load a page).
//  js can listen and respond to these events
//  when an element is given an event, there must be a an HANDLER, will be sent to a function, thus a function name.


function sayHi (){
    let body = document.getElementById("body");
    console.log(body);
    let btn = document.getElementById('btn');
    console.log(btn);
    
    btn.style.backgroundColor = 'white';
    btn.style.padding = '14px 20px';
    btn.style.borderRadius = '5px';
    btn.style.border = 'none';
    btn.style.color = 'red';
    btn.style.fontSize = '20px';
    btn.style.fontWeight = '900';
    btn.textContent = 'Hello';

    body.style.backgroundColor = 'tomato';
    // alert('Hi everyone, I hope your are having fun with js');
}



function canCalculate(){
    let firstVal = Number(document.getElementById("inp1").value);
    let oper = document.getElementById("operator").value;
    let secondVal = Number(document.getElementById("inp2").value);
    let answer = document.getElementById("answer");

    // These will clear the inputs after parsing the code
    document.getElementById("inp1").value = '';
    document.getElementById("inp2").value = '';
    document.getElementById("operator").value = '';

    if (oper == '+'){
        let sum = firstVal + secondVal;
        answer.innerHTML = `answer: ${sum}`;
    }else if (oper == '-'){
        sum = firstVal - secondVal;
        answer.innerHTML = `answer: ${sum}`;
    }else if (oper == '/'){
        sum = firstVal / secondVal;
        answer.innerHTML = `answer: ${sum}`;
    }else if (oper == 'x'){
        sum = firstVal * secondVal;
        answer.innerHTML = `answer: ${sum}`;
    }else{
        alert("Invalid");
    }
}