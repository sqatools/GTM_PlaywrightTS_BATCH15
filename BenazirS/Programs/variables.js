//Swap two variables with a temporary variable

let a= 100;
let b= 200;
let c;

console.log("value of a" , a)
console.log ("value of b" , b)
console.log("value of c ", c)

c=a;
a=b
b=c
console.log ("after swapping")
console.log("value of a" , a)
console.log ("value of b" , b)
console.log("value of c ", c)

//Swap two variables with destructuring
let first = "login";
let second = "logout";
[first, second] = [second, first];
console.log(first, second);
console.log(second)

//Build a message with a template literal
const user = 'qa_admin';
const role = 'Admin';
const message = `Logged in as ${user} (${role})`;
console.log(message); //Logged in as qa_admin (Admin)

//Block scope with let
//Declare status outside an if block and a different status inside it. 
// Print both to show they are separate.

function blockTest(){    
    let status = "Passed"
    if(true){
    let status = "failed"
    console.log("inside status" , status)
    }
    console.log("outside status", status)
}
blockTest()

const settings = { headless: true, retries: 0 };
settings.retries = 2;
settings.headless = false;
console.log(settings);