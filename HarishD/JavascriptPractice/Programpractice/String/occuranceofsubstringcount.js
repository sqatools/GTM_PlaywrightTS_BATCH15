var name= "banana"
var substring= "an"
var count=0

for (var i=0;i<=name.length-1;i++)
{
    if(name.substring(i,i+substring.length)==substring)

        // name[b]= 0
        //((0,0+2)==an) 
        //(0,2)==an
        //b,a ==an
    {
        count++
    }
}
console.log(count)