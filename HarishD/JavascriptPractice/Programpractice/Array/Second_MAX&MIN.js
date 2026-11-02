var array = [4, 6, 7, 11, 13, 116, 25, 29];

var max = array[0];
var secondMax = array[0];

for (var i = 0; i < array.length; i++) {

    if (array[i] > max) {      //4>4 = false             | 6>4= true       | 7>6=true    |11>7=true|13>11=true|116>13=true|25>116=false
        secondMax = max;       //if block cannot execute | second max=4    | secondmax=6 |second max=7|secondmax=11|13|
        max = array[i];        //if block cannot execute |  max =6         | max=7       | max=11|max=13|116
    }

    else if (array[i] > secondMax && array[i] != max)  //25>13 && 25!=116 |29>25 && 29!=116
        secondMax = array[i]      //25  |29  
}

console.log("Max number is :", max);
console.log("Second Max number is :", secondMax);

console.log("########################")

var array2 = [25, 27, 18, 2, 10, 14, 5, 15,]
var min = array2[0]
var secondmin = array2[0]

for (var i = 0; i < array2.length; i++) {
    if (array2[i] < min){
        secondmin = min
         min = array2[i]
    }
    else if(array2[i]< secondmin && array2[i]!=min) 
        secondmin= array2[i]
}
console.log("min number is :", min);
console.log("Second mi number is :",secondmin );


var arr3=[20,30,10,15,25,50,100,75,64]
var max_value =0
var second_max=0
for (var num of arr3){
    if (num>max_value) { //  20>0  |30>20 -true| 10>30-false
        second_max=max_value  //0 | 20
        max_value=num // 20     |30
    } 
    else if(num> second_max  && num<max_value)  //10> 
        second_max=num    //30
        
}
console.log("Max value is :", max_value)
console.log("Second max value is :", second_max)    


