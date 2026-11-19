var arr = [1, 34, 25, 16, 15, 34, 25, 10, 12, 29];
var count = {};
var duplicateCount = 0;

for (var val of arr) {

    if (count[val])     //count[1]=undefined|count[34]=undefined|count[25]=undefined|count[16]=undefined|count[15]=undefined|count[10]=undefined|count[12]=undefined|count[29]=undefined
    //count[34=1]|count[25]=1
    {
        count[val]++; //count[34]=2|count[25]=2
    }
    else {
        count[val] = 1;    //count[1]=1|count[34]=1|count[25]=1|count[16]=1|count[15]=1|count[10]=1|count[12]=1|count[29]=1
    }
}

for (var key in count)
    console.log("Key:", key);
{
    if (count[key] > 1) {
        duplicateCount++;
    }
}
console.log("Total duplicate values:", duplicateCount);