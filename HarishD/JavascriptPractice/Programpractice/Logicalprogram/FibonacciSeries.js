// Find the Fibonacci series of given number 10

var num = 10;
var a = 0;
var b = 1; 

for (var i = 0; i < num; i++) {

    var c = a + b;
    a = b;
    b = c;
    console.log(a);

}