var name ="Harish"

var reverse = ""

var  result = true

for (var i=name.length-1;i>=0;i--)
{
     reverse = reverse+name[i]
}
console.log(reverse)

if (name === reverse) {
    console.log("It is a Palindrome");
}
else {
    console.log("It is not a Palindrome");
}

