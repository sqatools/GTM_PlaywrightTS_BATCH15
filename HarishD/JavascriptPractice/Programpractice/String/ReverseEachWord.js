var name ="Harish Deshpande Vijay"
var newword= name.split(" ")
console.log(newword)
var result =""

for (var word of newword )
{
    var reverse = " "
    for (var i=word.length-1;i>=0;i--)
    {
        reverse = reverse+word[i]
    }
     
    result = result + reverse+ " "

}

console.log(result)

