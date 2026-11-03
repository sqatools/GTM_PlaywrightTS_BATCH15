// Write a program for sorting
var a = [21, 11, 15, 1, 6, 22, 12];

for (var i = 0; i < a.length; i++) {
    for (var j = i + 1; j < a.length; j++) {

        if (a[i] > a[j]) {      // if the condition true  21>16
            var temp = a[i];       // temp = 21
            a[i] = a[j];           //  a[i] = 16
            a[j] = temp;            // a[j] = 21
        }
    }
}

console.log("Sorted array:", a);


